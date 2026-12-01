(() => {
  'use strict';
  const config = window.DQ_FLOW_CONFIG || {};
  function mediaURL(value) {
    if (typeof value !== 'string' || !value.trim()) return null;
    try {
      const url = new URL(value, document.baseURI);
      return ['https:', 'http:', 'file:'].includes(url.protocol) ? url.href : null;
    } catch { return null; }
  }
  document.querySelectorAll('[data-video]').forEach(slot => {
    const src = mediaURL(config.videos?.[slot.dataset.video]);
    if (!src) return;
    const video = slot.querySelector('video') || document.createElement('video');
    const placeholder = document.createElement('div');
    placeholder.className = 'video-placeholder';
    const message = document.createElement('span');
    placeholder.append(message);
    video.controls = true;
    video.playsInline = true;
    video.preload = slot.dataset.video === 'cover' ? 'metadata' : 'none';
    video.setAttribute('aria-label', slot.dataset.title);
    video.addEventListener('error', () => {
      message.textContent = 'Video unavailable. Please check back later.';
      slot.replaceChildren(placeholder);
    }, { once: true });
    if (video.src !== src) video.src = src;
    if (!slot.contains(video)) slot.replaceChildren(video);
    if (slot.dataset.video === 'cover') {
      video.muted = true;
      video.loop = true;
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        video.autoplay = true;
        video.play().catch(() => { /* Native controls remain available. */ });
      }
    }
  });
  for (const name of ['paper', 'code']) {
    const url = mediaURL(config[name + 'Url']);
    if (!url) continue;
    const link = document.createElement('a');
    link.href = url;
    link.className = 'action action-primary';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = name === 'paper' ? 'Paper' : 'Code';
    document.querySelector(`[data-resource="${name}"]`).replaceWith(link);
  }
  const toggle = document.querySelector('.nav-toggle');
  const navigation = document.querySelector('.nav-links');
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
      navigation.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
  document.querySelector('#copy-citation').addEventListener('click', async () => {
    const citation = document.querySelector('#citation-text');
    const status = document.querySelector('#citation-status');
    try {
      await navigator.clipboard.writeText(citation.textContent);
      status.textContent = 'Citation copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(citation);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Citation selected. Press Ctrl+C (or Command+C) to copy.';
    }
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navigation.querySelectorAll('a').forEach(link => {
          if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-10% 0px -65% 0px' });
    document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
  }
})();
