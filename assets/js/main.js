/* ============================================================
   MAIN — bootstraps global features on every page
   ============================================================ */
(function () {
  'use strict';

  window.addEventListener('DOMContentLoaded', () => {
    // Apply language
    if (window.Language) Language.apply();

    // Language switch buttons
    document.querySelectorAll('.lang-switch__btn').forEach(btn => {
      btn.addEventListener('click', () => {
        Language.set(btn.getAttribute('data-lang'));
      });
    });

    // Mark active nav link
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link, .mobile-nav__link').forEach(link => {
      const href = link.getAttribute('href') || '';
      if (href === path || href.endsWith('/' + path)) {
        link.setAttribute('aria-current', 'page');
      }
    });

    // Re-apply language on change (for dynamically inserted content)
    window.addEventListener('engel:languagechange', () => {
      Language.apply();
    });
  });
})();