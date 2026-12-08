(function () {
  try {
    var key = 'ainthinai.theme';
    var pref = window.localStorage.getItem(key);
    var isValid =
      pref === 'light' ||
      pref === 'dark' ||
      pref === 'paper' ||
      pref === 'abyss';
    var resolved = isValid
      ? pref
      : window.matchMedia &&
          window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'paper';
    var colors = {
      light: '#FFFFFF',
      dark: '#111318',
      paper: '#F7F3E8',
      abyss: '#04070D',
    };
    var root = document.documentElement;
    root.dataset.theme = resolved;
    root.dataset.themePreference = isValid ? pref : 'system';
    root.style.colorScheme =
      resolved === 'dark' || resolved === 'abyss' ? 'dark' : 'light';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', colors[resolved]);
  } catch (e) {
    document.documentElement.dataset.theme = 'paper';
    document.documentElement.style.colorScheme = 'light';
  }
})();
