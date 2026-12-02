<?php
/*
 * Online withdrawal ("Odstúpiť od zmluvy tu", § 20a zákona č. 108/2024 Z. z.).
 *
 * Receives the form from /odstupit-od-zmluvy/, then:
 *   1. appends the notice to a private log outside the web root (evidence of the date and time),
 *   2. emails the notice to the seller,
 *   3. emails the consumer a confirmation with the submitted content and the date and time of sending,
 *   4. redirects to /odstupit-od-zmluvy/odoslane/ (or /chyba/).
 *
 * The build copies this file to dist/odstupit-od-zmluvy/odoslat.php and fills in the
 * configuration block below from config.mjs. No third-party services, no cookies.
 * PHP 7.4+. Uses PHP mail(), which on Webglobe sends through their mail servers
 * (covered by the medovnikysona.sk SPF record).
 *
 * Local test without sending real emails:
 *   KURZY_MAIL_TEST=/tmp/mails.txt php -S 127.0.0.1:8080 -t dist
 */

declare(strict_types=1);

$CONFIG = json_decode(<<<'JSON'
/*CONFIG_JSON*/
JSON, true);

date_default_timezone_set('Europe/Bratislava');
$base = rtrim(dirname($_SERVER['SCRIPT_NAME'] ?? '/odstupit-od-zmluvy/odoslat.php'), '/') . '/';

function done(string $page): void
{
    global $base;
    header('Cache-Control: no-store');
    header('Location: ' . $base . $page . '/', true, 303);
    exit;
}

/** One line of text: no line breaks or control characters, limited length. */
function clean(string $s, int $max): string
{
    $s = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $s) ?? '';
    $s = trim(preg_replace('/\s+/u', ' ', $s) ?? '');
    return mb_substr($s, 0, $max);
}

function send_mail(string $to, string $subject, string $body, string $replyTo): bool
{
    global $CONFIG;
    $fromName = '=?UTF-8?B?' . base64_encode($CONFIG['fromName']) . '?=';
    $headers = [
        'From: ' . $fromName . ' <' . $CONFIG['sellerEmail'] . '>',
        'Reply-To: ' . $replyTo,
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
    ];
    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

    $testFile = getenv('KURZY_MAIL_TEST');
    if ($testFile) {
        $mail = "To: $to\nSubject: $subject\n" . implode("\n", $headers) . "\n\n$body\n\n=====\n\n";
        return file_put_contents($testFile, $mail, FILE_APPEND) !== false;
    }
    $ok = @mail($to, $encodedSubject, $body, implode("\r\n", $headers), '-f' . $CONFIG['sellerEmail']);
    if (!$ok) {
        // some hosts don't allow the envelope sender parameter
        $ok = @mail($to, $encodedSubject, $body, implode("\r\n", $headers));
    }
    return $ok;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: ' . $base, true, 303);
    exit;
}

// Honeypot: people don't see this field, bots fill it in. Pretend success.
if (($_POST['web'] ?? '') !== '') {
    done('odoslane');
}

$name = clean((string) ($_POST['meno'] ?? ''), 120);
$email = clean((string) ($_POST['email'] ?? ''), 200);
$course = clean((string) ($_POST['kurz'] ?? ''), 200);
$order = clean((string) ($_POST['objednavka'] ?? ''), 120);

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    done('chyba');
}
if (!in_array($course, $CONFIG['courses'], true)) {
    $course = $course === '' ? $CONFIG['courses'][0] : $course;
}

$sentAt = date('j. n. Y \o H:i:s');
$seller = $CONFIG['seller'];

$content = "Týmto oznamujem, že odstupujem od zmluvy o poskytnutí tohto online kurzu:\n\n"
    . "Kurz: $course\n"
    . 'Číslo alebo dátum objednávky: ' . ($order !== '' ? $order : 'neuvedené') . "\n"
    . "Meno a priezvisko: $name\n"
    . "E-mail použitý pri objednávke: $email\n\n"
    . "Dátum a čas odoslania: $sentAt\n"
    . "Odoslané cez online funkciu „Odstúpiť od zmluvy tu“ na stránke {$CONFIG['site']}.";

// 1. Private log (outside the web root, next to the deploy folder), if that folder exists.
$docroot = dirname(__DIR__);
$private = dirname($docroot, 2) . '/' . basename($docroot) . '-deploy';
if (is_dir($private) && is_writable($private)) {
    $line = json_encode([
        'sentAt' => date('c'),
        'name' => $name,
        'email' => $email,
        'course' => $course,
        'order' => $order,
        'ip' => $_SERVER['REMOTE_ADDR'] ?? '',
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    @file_put_contents($private . '/odstupenia.log', $line . "\n", FILE_APPEND | LOCK_EX);
}

// 2. Notice to the seller.
$toSeller = send_mail(
    $CONFIG['sellerEmail'],
    "Odstúpenie od zmluvy: $name",
    "Prišlo nové odstúpenie od zmluvy cez stránku {$CONFIG['site']}.\n\n"
        . "$content\n\n"
        . "Spotrebiteľovi sme automaticky poslali potvrdenie o prijatí. Odpoveďou na tento e-mail napíšete priamo jemu.\n",
    $email
);
if (!$toSeller) {
    done('chyba');
}

// 3. Confirmation to the consumer (durable medium: content plus date and time of sending).
send_mail(
    $email,
    'Potvrdenie: prijali sme vaše odstúpenie od zmluvy',
    "Dobrý deň,\n\n"
        . "potvrdzujeme, že sme prijali vaše odstúpenie od zmluvy. Jeho obsah:\n\n"
        . "$content\n\n"
        . "Ak vám vzniklo právo na odstúpenie od zmluvy, vrátime vám zaplatenú sumu najneskôr do 14 dní rovnakým spôsobom, akým ste platili, a zrušíme prístup ku kurzu. "
        . "Ak ste pri objednávke výslovne súhlasili so sprístupnením kurzu ihneď po zaplatení a kurz vám bol sprístupnený, právo na odstúpenie od zmluvy ste týmto súhlasom stratili (bod 8.2 obchodných podmienok). O ďalšom postupe vás budeme informovať e-mailom.\n\n"
        . "Ak máte otázky, odpovedzte na tento e-mail.\n\n"
        . "S pozdravom\n"
        . "$seller\n"
        . "{$CONFIG['sellerEmail']}\n",
    $CONFIG['sellerEmail']
);

done('odoslane');
