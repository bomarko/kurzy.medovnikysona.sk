// Small progressive enhancements. Everything works without JavaScript too.
(function () {
  'use strict';

  // 0. Main menu. Phones: the hamburger opens the menu, "Kurzy" opens its two items on tap.
  //    Desktop: "Kurzy" opens on hover, on keyboard focus and on click. Escape closes.
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('hlavne-menu');
  var drop = document.querySelector('.nav__drop');
  var parent = drop && drop.querySelector('.nav__parent');
  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }
  function setDrop(open) {
    if (!drop) return;
    parent.setAttribute('aria-expanded', String(open));
    drop.classList.toggle('is-open', open);
    drop.classList.toggle('is-closed', !open);
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
  }
  if (drop && parent) {
    parent.addEventListener('click', function () {
      setDrop(parent.getAttribute('aria-expanded') !== 'true');
    });
    drop.addEventListener('mouseleave', function () { drop.classList.remove('is-closed'); });
    drop.addEventListener('focusout', function (e) {
      if (!drop.contains(e.relatedTarget)) { setDrop(false); drop.classList.remove('is-closed'); }
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (drop && drop.contains(document.activeElement)) {
      setDrop(false);
      parent.focus();
    } else if (nav && nav.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', function (e) {
    if (drop && !drop.contains(e.target)) { setDrop(false); drop.classList.remove('is-closed'); }
    if (nav && toggle && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });

  // 1. Teaser video: load the YouTube/Vimeo player only after a click.
  //    Faster page, and no third-party requests until the visitor wants the video.
  document.querySelectorAll('.video__play[data-embed]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var iframe = document.createElement('iframe');
      iframe.src = link.getAttribute('data-embed');
      iframe.title = link.getAttribute('aria-label') || 'Video';
      iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
      iframe.allowFullscreen = true;
      link.parentNode.replaceChild(iframe, link);
      iframe.focus();
    });
  });

  // 1b. Self-hosted teaser (MP4 on this site): swap the poster for a <video> on click.
  document.querySelectorAll('.video__play[data-video]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var video = document.createElement('video');
      video.src = link.getAttribute('data-video');
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.setAttribute('aria-label', link.getAttribute('aria-label') || 'Video');
      link.parentNode.replaceChild(video, link);
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    });
  });

  // 2. Sticky buy bar on phones: visible only while neither the hero buy
  //    button nor the final call to action is on screen.
  var bar = document.querySelector('[data-buybar]');
  var targets = ['hero-buy', 'final-buy']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  if (bar && targets.length && 'IntersectionObserver' in window) {
    var visible = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) visible.add(en.target); else visible.delete(en.target);
      });
      bar.classList.toggle('is-visible', visible.size === 0);
    });
    targets.forEach(function (t) { io.observe(t); });
  } else if (bar) {
    bar.classList.add('is-visible');
  }

  // 3. Gallery lightbox using the native <dialog> element.
  var links = document.querySelectorAll('[data-lightbox]');
  if (links.length && typeof HTMLDialogElement === 'function') {
    var dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', 'Zväčšená fotografia');
    dialog.innerHTML = '<button type="button" class="lightbox__close">Zavrieť ×</button><img alt="">';
    document.body.appendChild(dialog);
    var img = dialog.querySelector('img');
    dialog.querySelector('button').addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    links.forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var thumb = a.querySelector('img');
        img.src = a.href;
        img.alt = thumb ? thumb.alt : '';
        dialog.showModal();
      });
    });
  }
})();
