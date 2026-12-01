// Small progressive enhancements. Everything works without JavaScript too.
(function () {
  'use strict';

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
