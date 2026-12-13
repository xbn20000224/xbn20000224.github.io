// Load the saved preference before the first paint. Storage may be disabled.
const root = document.documentElement;
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
let preference;
try {
  preference = localStorage.getItem('theme');
} catch {}

function setTheme() {
  root.dataset.theme = preference || (systemTheme.matches ? 'dark' : 'light');
}

setTheme();
systemTheme.addEventListener('change', setTheme);

document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.theme-toggle');
  button.hidden = false;
  button.addEventListener('click', () => {
    preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme();
    try {
      localStorage.setItem('theme', preference);
    } catch {}
  });
});
