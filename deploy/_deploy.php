<?php
/**
 * Deploy endpoint for kurzy.medovnikysona.sk (Webglobe multihosting: no SSH, no shell, cron can only call a URL).
 *
 * Every push to main makes GitHub Actions build the site and publish it as a GitHub Release
 * (site.zip, site.zip.sha256, release.txt). Then this script is called (by the Action right away, and by a
 * Webglobe cron as a fallback). It downloads the release from github.com, verifies the checksum, unpacks it
 * into a private folder and syncs the files into the subdomain folder. No GitHub API and no token are used
 * (public repo, plain download URLs), so there is no rate limit to hit.
 *
 *   https://kurzy.medovnikysona.sk/_deploy.php?key=KEY                     newest release (cron)
 *   https://kurzy.medovnikysona.sk/_deploy.php?key=KEY&release=release-<sha> a specific release (the Action)
 *   ...&force=1                                                            re-deploy even if already live
 * The key can also be sent as the header "X-Deploy-Key". A wrong or missing key gets a plain 404.
 *
 * First installation: Webglobe FTP can only reach public_html, but the subdomain serves
 * /home/html/<domain>/_sub/kurzy. So this file is uploaded to public_html/_sub/kurzy and opened once through the
 * main domain (https://medovnikysona.sk/_sub/kurzy/_deploy.php?key=KEY): it then moves itself into the real
 * subdomain folder (same approach as objednavky, see its docs/runbooks/deploy.md).
 *
 * Layout on the server:
 *   /home/html/<domain>/_sub/kurzy/          what the subdomain serves (the site + this file)
 *   /home/html/<domain>/kurzy-deploy/        PRIVATE: state.json, lock, releases/<tag>/ (last 3 kept)
 *
 * Written for PHP 7.4+ (the main domain still runs 7.4). The key below is a SHA-256 hash, filled in by
 * scripts/prepare-deploy.mjs. The key itself is never stored on the server or in Git.
 */
declare(strict_types=1);

const KEY_SHA256 = '__KEY_SHA256__';
const REPO = 'bomarko/kurzy.medovnikysona.sk';
// Never deleted or overwritten in the subdomain folder.
const KEEP = ['_deploy.php', '.well-known', '.user.ini'];

header('Content-Type: text/plain; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function finish(int $code, string $msg): void
{
    http_response_code($code);
    echo $msg, "\n";
    exit;
}

// ---------------------------------------------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------------------------------------------
$key = $_SERVER['HTTP_X_DEPLOY_KEY'] ?? ($_GET['key'] ?? '');
if (!is_string($key) || $key === '' || strlen(KEY_SHA256) !== 64 || !hash_equals(KEY_SHA256, hash('sha256', $key))) {
    finish(404, 'Not found');
}

// ---------------------------------------------------------------------------------------------------------------
// First installation: opened from public_html/_sub/<name> through the main domain -> move into the real folder
// ---------------------------------------------------------------------------------------------------------------
if (preg_match('#^(/.+)/public_html/_sub/([a-z0-9-]+)$#', __DIR__, $m)) {
    $target = $m[1] . '/_sub/' . $m[2];
    if (!is_dir($target) && !mkdir($target, 0755, true)) {
        finish(500, "Cannot create $target");
    }
    if (!copy(__FILE__, $target . '/_deploy.php')) {
        finish(500, "Cannot copy myself into $target");
    }
    @unlink(__FILE__);
    @rmdir(__DIR__);
    $host = $m[2] . '.' . basename($m[1]);
    finish(200, "OK: moved to $target/_deploy.php\n\nNext: open https://$host/_deploy.php?key=<the same key>\nor push to GitHub, the Action will call it.");
}

// ---------------------------------------------------------------------------------------------------------------
// Deploy
// ---------------------------------------------------------------------------------------------------------------
$docroot = __DIR__;
if (basename(dirname($docroot)) !== '_sub') {
    finish(500, "Unexpected location $docroot (expected .../_sub/<name>)");
}
$private = dirname($docroot, 2) . '/' . basename($docroot) . '-deploy';

set_time_limit(120);

try {
    foreach ([$private, "$private/releases"] as $d) {
        if (!is_dir($d) && !mkdir($d, 0700, true)) {
            throw new RuntimeException("Cannot create $d");
        }
    }
    $lock = fopen("$private/lock", 'c');
    if (!$lock || !flock($lock, LOCK_EX | LOCK_NB)) {
        finish(409, 'Another deploy is running, try again in a minute.');
    }

    $base = 'https://github.com/' . REPO . '/releases';
    $tag = isset($_GET['release']) ? (string) $_GET['release'] : trim(fetch("$base/latest/download/release.txt"));
    if (!preg_match('/^release-[0-9a-f]{7,40}$/', $tag)) {
        throw new RuntimeException('Invalid release name: ' . substr($tag, 0, 60));
    }

    $statePath = "$private/state.json";
    $state = is_file($statePath) ? (json_decode((string) file_get_contents($statePath), true) ?: []) : [];
    if (($state['release'] ?? '') === $tag && empty($_GET['force'])) {
        finish(200, "Up to date: $tag (deployed {$state['deployed_at']})");
    }

    // Download and verify
    $zipPath = "$private/site.zip";
    fetch("$base/download/$tag/site.zip", $zipPath);
    $want = strtolower(substr(trim(fetch("$base/download/$tag/site.zip.sha256")), 0, 64));
    if (!preg_match('/^[0-9a-f]{64}$/', $want) || !hash_equals($want, hash_file('sha256', $zipPath))) {
        @unlink($zipPath);
        throw new RuntimeException('Checksum mismatch, nothing changed.');
    }

    // Unpack into the private releases folder
    $rel = "$private/releases/$tag";
    removeTree($rel);
    if (!mkdir($rel, 0755, true)) {
        throw new RuntimeException("Cannot create $rel");
    }
    $zip = new ZipArchive();
    if ($zip->open($zipPath) !== true) {
        throw new RuntimeException('Cannot open the zip.');
    }
    for ($i = 0; $i < $zip->numFiles; $i++) {
        $name = (string) $zip->getNameIndex($i);
        if ($name === '' || $name[0] === '/' || strpos($name, '..') !== false || strpos($name, '\\') !== false) {
            throw new RuntimeException("Unsafe path in zip: $name");
        }
    }
    if (!$zip->extractTo($rel)) {
        throw new RuntimeException('Cannot unpack the zip.');
    }
    $zip->close();
    @unlink($zipPath);
    if (!is_file("$rel/index.html")) {
        throw new RuntimeException('The package has no index.html, nothing changed.');
    }

    // Sync into the subdomain folder: new and changed files first, then remove what the release no longer has
    $updated = syncTree($rel, $docroot);
    $removed = pruneTree($docroot, $rel, true);

    // Keep the 3 newest releases
    $dirs = glob("$private/releases/release-*", GLOB_ONLYDIR) ?: [];
    usort($dirs, function ($a, $b) { return filemtime($b) <=> filemtime($a); });
    foreach (array_slice($dirs, 3) as $old) {
        removeTree($old);
    }

    $state = ['release' => $tag, 'deployed_at' => date('c')];
    file_put_contents($statePath, json_encode($state));
    finish(200, "Deployed $tag: $updated file(s) updated, $removed removed.");
} catch (Throwable $e) {
    finish(500, 'Deploy failed: ' . $e->getMessage());
}

// ---------------------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------------------
/** Downloads $url (following redirects). Returns the body, or saves it to $saveTo and returns ''. */
function fetch(string $url, ?string $saveTo = null): string
{
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        $fh = null;
        $opts = [
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_MAXREDIRS => 5,
            CURLOPT_CONNECTTIMEOUT => 15,
            CURLOPT_TIMEOUT => 90,
            CURLOPT_USERAGENT => 'kurzy-medovnikysona-deploy',
            CURLOPT_FAILONERROR => true,
        ];
        if ($saveTo !== null) {
            $fh = fopen($saveTo, 'wb');
            $opts[CURLOPT_FILE] = $fh;
        } else {
            $opts[CURLOPT_RETURNTRANSFER] = true;
        }
        curl_setopt_array($ch, $opts);
        $res = curl_exec($ch);
        $err = curl_error($ch);
        if (PHP_VERSION_ID < 80000) {
            curl_close($ch); // no-op (and deprecated) since PHP 8
        }
        if ($fh) {
            fclose($fh);
        }
        if ($res === false) {
            throw new RuntimeException("Download failed: $url ($err)");
        }
        return $saveTo !== null ? '' : (string) $res;
    }
    $ctx = stream_context_create(['http' => ['user_agent' => 'kurzy-medovnikysona-deploy', 'timeout' => 90, 'follow_location' => 1]]);
    $data = @file_get_contents($url, false, $ctx);
    if ($data === false) {
        throw new RuntimeException("Download failed: $url");
    }
    if ($saveTo !== null) {
        file_put_contents($saveTo, $data);
        return '';
    }
    return $data;
}

/** Copies new or changed files from $src into $dst. Each file is written to a temp name, then renamed. */
function syncTree(string $src, string $dst): int
{
    $count = 0;
    foreach (scandir($src) ?: [] as $name) {
        if ($name === '.' || $name === '..') {
            continue;
        }
        $s = "$src/$name";
        $d = "$dst/$name";
        if (is_dir($s)) {
            if (is_file($d) || is_link($d)) {
                unlink($d);
            }
            if (!is_dir($d) && !mkdir($d, 0755)) {
                throw new RuntimeException("Cannot create $d");
            }
            $count += syncTree($s, $d);
        } else {
            if (is_file($d) && filesize($d) === filesize($s) && hash_file('sha1', $d) === hash_file('sha1', $s)) {
                continue;
            }
            if (is_dir($d)) {
                removeTree($d);
            }
            $tmp = "$d.deploy-tmp";
            if (!copy($s, $tmp) || !rename($tmp, $d)) {
                @unlink($tmp);
                throw new RuntimeException("Cannot write $d");
            }
            @chmod($d, 0644);
            $count++;
        }
    }
    return $count;
}

/** Removes from $dst everything that $src does not have (KEEP entries at the top level are left alone). */
function pruneTree(string $dst, string $src, bool $top): int
{
    $count = 0;
    foreach (scandir($dst) ?: [] as $name) {
        if ($name === '.' || $name === '..' || ($top && in_array($name, KEEP, true))) {
            continue;
        }
        $d = "$dst/$name";
        $s = "$src/$name";
        if (is_link($d)) {
            if (!file_exists($s)) {
                unlink($d);
                $count++;
            }
        } elseif (is_dir($d)) {
            if (is_dir($s)) {
                $count += pruneTree($d, $s, false);
            } else {
                removeTree($d);
                $count++;
            }
        } elseif (!file_exists($s)) {
            unlink($d);
            $count++;
        }
    }
    return $count;
}

function removeTree(string $path): void
{
    if (is_link($path) || is_file($path)) {
        unlink($path);
        return;
    }
    if (!is_dir($path)) {
        return;
    }
    foreach (scandir($path) ?: [] as $name) {
        if ($name !== '.' && $name !== '..') {
            removeTree("$path/$name");
        }
    }
    rmdir($path);
}
