/* PRO TECH SOLUTIONS — Lightweight Client Interactions + Dark/Light Theme Switcher */
(function () {
  'use strict';

  var STORAGE_KEY = 'protech-theme';
  var root = document.documentElement;

  function applyTheme(theme) {
    var normalized = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', normalized);

    var toggles = document.querySelectorAll('[data-theme-toggle]');
    toggles.forEach(function (btn) {
      var isLight = normalized === 'light';
      btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
      btn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
      btn.setAttribute('title', isLight ? 'Switch to dark mode' : 'Switch to light mode');
      var label = btn.querySelector('.theme-label');
      if (label) {
        label.textContent = isLight ? 'Dark' : 'Light';
      }
    });
  }

  // Initialize from saved preference (defaults strictly to dark)
  var saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    saved = null;
  }
  applyTheme(saved === 'light' ? 'light' : 'dark');

  // Wire up theme toggle buttons
  var themeButtons = document.querySelectorAll('[data-theme-toggle]');
  themeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      var next = current === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {
        // Ignore storage restrictions
      }
    });
  });

  // Mobile navigation toggle
  var toggleBtn = document.querySelector('[data-menu-toggle]');
  var navWrap = document.querySelector('[data-nav-wrap]');
  if (toggleBtn && navWrap) {
    toggleBtn.addEventListener('click', function () {
      var isOpen = navWrap.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // Dynamic copyright year
  var yearEl = document.querySelector('[data-year]');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Quote & inquiry form handler (works cleanly on static GitHub Pages)
  var quoteForm = document.querySelector('[data-quote-form]');
  if (quoteForm) {
    quoteForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = (quoteForm.querySelector('#name') || {}).value || '';
      var email = (quoteForm.querySelector('#email') || {}).value || '';
      var phone = (quoteForm.querySelector('#phone') || {}).value || '';
      var service = (quoteForm.querySelector('#service') || {}).value || 'Printing Service';
      var details = (quoteForm.querySelector('#details') || {}).value || '';

      var subject = encodeURIComponent('Quote Request: ' + service + ' - ' + name);
      var body = encodeURIComponent(
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        'Phone: ' + phone + '\n' +
        'Service: ' + service + '\n\n' +
        'Project Details:\n' + details
      );

      var statusEl = document.querySelector('[data-form-status]');
      if (statusEl) {
        statusEl.textContent = 'Thank you, ' + name + '! Opening your email client to send your quote request to PRO TECH SOLUTIONS.';
        statusEl.classList.add('visible');
      }

      window.location.href = 'mailto:info@protechsystems.lk?subject=' + subject + '&body=' + body;
    });
  }
})();
