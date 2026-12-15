// theme.js - owner: Member 3 (dark theme and the theme toggle).
// Uses the saved choice, otherwise the system setting, and keeps the button in step.
(function () {
  var KEY = 'forge-theme';
  var root = document.documentElement;
  var system = window.matchMedia('(prefers-color-scheme: dark)');

  function saved() {
    try {
      var value = localStorage.getItem(KEY);
      return value === 'dark' || value === 'light' ? value : null;
    } catch (error) {
      return null; // storage blocked
    }
  }

  function save(theme) {
    try {
      localStorage.setItem(KEY, theme);
    } catch (error) {
      // storage blocked: the choice lasts until the page is closed
    }
  }

  // Use a button the page already has, otherwise add one at the start of the header.
  // A button this file creates carries the action as its visible label, so it is
  // rewritten on every change; a button the page supplies keeps its own markup.
  var button = document.querySelector('[data-theme-toggle]');
  var created = false;
  if (!button) {
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    button.setAttribute('data-theme-toggle', '');
    button.textContent = 'Dark theme';
    created = true;
    (document.querySelector('header') || document.body).prepend(button);
  }

  function apply(theme) {
    var dark = theme === 'dark';
    root.setAttribute('data-theme', theme);
    if (created) button.textContent = dark ? 'Light theme' : 'Dark theme';
    button.setAttribute('aria-pressed', String(dark));
    button.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }

  apply(saved() || (system.matches ? 'dark' : 'light'));

  button.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next);
    save(next);
  });

  // Follow the system while the visitor has not chosen.
  system.addEventListener('change', function (event) {
    if (!saved()) apply(event.matches ? 'dark' : 'light');
  });
})();
