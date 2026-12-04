(function () {
  function toggleTheme() {
    var body = document.body;
    var themeIcon = document.getElementById('theme-icon');
    var themeText = document.getElementById('theme-text');
    var notifBanner = document.getElementById('notif-banner');
    body.classList.toggle('light-theme');
    var light = body.classList.contains('light-theme');
    if (themeIcon) {
      themeIcon.className = light ? 'fa-solid fa-moon text-indigo-600' : 'fa-solid fa-sun text-brand-teal';
    }
    if (themeText) {
      themeText.textContent = light ? 'Dark Mode' : 'Light Mode';
    }
    if (notifBanner) {
      notifBanner.className = light
        ? 'bg-emerald-50 border-b border-emerald-200 px-4 py-2.5 text-center text-xs md:text-sm font-medium text-emerald-700 flex items-center justify-center gap-2 transition duration-150'
        : 'bg-brand-emerald/10 border-b border-brand-emerald/20 px-4 py-2.5 text-center text-xs md:text-sm font-medium text-brand-emerald flex items-center justify-center gap-2 transition duration-150';
    }
  }

  document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
    button.addEventListener('click', toggleTheme);
  });
})();
