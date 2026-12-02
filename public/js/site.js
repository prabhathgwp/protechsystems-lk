/* PRO TECH SOLUTIONS — Core Deferred Client Script
 * Handles theme persistence, mobile nav, Consent Mode v2, lazy AdSense, analytics events, and PWA SW.
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_KEY = 'protech-theme';
  var CONSENT_KEY = 'protech-consent-v2';

  // 1. Dark / Light Theme Switcher
  function applyTheme(theme) {
    var normalized = theme === 'light' ? 'light' : 'dark';
    if (root.getAttribute('data-theme') !== normalized) {
      root.setAttribute('data-theme', normalized);
    }
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    buttons.forEach(function (btn) {
      var isLight = normalized === 'light';
      btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
      btn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
      btn.setAttribute('title', isLight ? 'Switch to dark mode' : 'Switch to light mode');
      var label = btn.querySelector('.theme-label');
      if (label) label.textContent = isLight ? 'Dark' : 'Light';
    });
  }

  var savedTheme = null;
  try {
    savedTheme = localStorage.getItem(THEME_KEY);
  } catch (e) {}
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');

  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {}
    });
  });

  // 2. Mobile Navigation Toggle
  var menuBtn = document.querySelector('[data-menu-toggle]');
  var navWrap = document.querySelector('[data-nav-wrap]');
  if (menuBtn && navWrap) {
    menuBtn.addEventListener('click', function () {
      var open = navWrap.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // 3. Copyright Year
  var yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 4. Google Consent Mode v2 + Lazy GA4 & AdSense Loader
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;

  // Default denied until user grants consent (EEA/UK compliant)
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500,
  });

  var ga4Loaded = false;
  var adsLoaded = false;

  function loadGA4() {
    var ga4Id = root.getAttribute('data-ga4-id');
    if (!ga4Id || ga4Loaded) return;
    ga4Loaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ga4Id);
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', ga4Id, { anonymize_ip: true });
  }

  function loadAdSenseOnce() {
    var adsEnabled = root.getAttribute('data-ads-enabled') === 'true';
    var client = root.getAttribute('data-ads-client');
    if (!adsEnabled || !client || adsLoaded) return;
    adsLoaded = true;

    var slots = document.querySelectorAll('ins.adsbygoogle');
    if (!slots.length) return;

    var script = document.createElement('script');
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(client);
    script.onload = function () {
      slots.forEach(function () {
        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (e) {}
      });
    };
    document.head.appendChild(script);
  }

  function scheduleLazyAds() {
    if (root.getAttribute('data-ads-enabled') !== 'true') return;
    var triggered = false;
    function trigger() {
      if (triggered) return;
      triggered = true;
      loadAdSenseOnce();
    }

    ['scroll', 'pointerdown', 'keydown'].forEach(function (ev) {
      window.addEventListener(ev, trigger, { once: true, passive: true });
    });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(
        function (entries) {
          if (entries.some(function (e) { return e.isIntersecting; })) {
            io.disconnect();
            trigger();
          }
        },
        { rootMargin: '250px 0px' }
      );
      document.querySelectorAll('[data-ad-container]').forEach(function (el) {
        io.observe(el);
      });
    }
  }

  function applyConsentState(state) {
    var granted = state === 'granted';
    gtag('consent', 'update', {
      ad_storage: granted ? 'granted' : 'denied',
      ad_user_data: granted ? 'granted' : 'denied',
      ad_personalization: granted ? 'granted' : 'denied',
      analytics_storage: granted ? 'granted' : 'denied',
    });
    if (granted) {
      loadGA4();
      window.addEventListener('load', scheduleLazyAds, { once: true });
      if (document.readyState === 'complete') scheduleLazyAds();
    }
  }

  var banner = document.querySelector('[data-consent-banner]');
  var consentActive = banner && banner.getAttribute('data-consent-active') === 'true';
  var savedConsent = null;
  try {
    savedConsent = localStorage.getItem(CONSENT_KEY);
  } catch (e) {}

  if (savedConsent === 'granted' || savedConsent === 'denied') {
    root.setAttribute('data-consent-decided', 'true');
    applyConsentState(savedConsent);
  } else if (!consentActive) {
    root.setAttribute('data-consent-decided', 'true');
  }

  document.querySelectorAll('[data-consent-accept]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      try {
        localStorage.setItem(CONSENT_KEY, 'granted');
      } catch (e) {}
      root.setAttribute('data-consent-decided', 'true');
      applyConsentState('granted');
    });
  });

  document.querySelectorAll('[data-consent-reject]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      try {
        localStorage.setItem(CONSENT_KEY, 'denied');
      } catch (e) {}
      root.setAttribute('data-consent-decided', 'true');
      applyConsentState('denied');
    });
  });

  document.querySelectorAll('[data-manage-consent]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      root.removeAttribute('data-consent-decided');
      if (banner) {
        banner.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // 5. Privacy-Safe Event Tracking Helper (active only when GA4 granted)
  function trackEvent(name, params) {
    if (typeof window.gtag === 'function' && ga4Loaded) {
      window.gtag('event', name, params || {});
    }
  }
  window.protechTrack = trackEvent;

  document.addEventListener('click', function (e) {
    var target = e.target && e.target.closest ? e.target.closest('[data-track], a[href^="http"]') : null;
    if (!target) return;
    var custom = target.getAttribute('data-track');
    if (custom) {
      trackEvent(custom, { page_path: location.pathname });
    } else if (target.hostname && target.hostname !== location.hostname) {
      trackEvent('outbound_click', { destination: target.href });
    }
  });

  // Guide scroll depth tracking (50% & 90%)
  if (location.pathname.indexOf('/guides/') === 0 && location.pathname.length > 8) {
    var hit50 = false;
    var hit90 = false;
    window.addEventListener(
      'scroll',
      function () {
        var docH = document.documentElement.scrollHeight - window.innerHeight;
        if (docH <= 0) return;
        var pct = (window.scrollY / docH) * 100;
        if (!hit50 && pct >= 50) {
          hit50 = true;
          trackEvent('guide_scroll_depth', { percent: 50, page: location.pathname });
        }
        if (!hit90 && pct >= 90) {
          hit90 = true;
          trackEvent('guide_scroll_depth', { percent: 90, page: location.pathname });
        }
      },
      { passive: true }
    );
  }

  // 6. Service Worker Registration (PWA offline + stale-while-revalidate caching)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }
})();
