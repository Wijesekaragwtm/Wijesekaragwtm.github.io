const body = document.body;
const toggle = document.getElementById('themeToggle');
const icon = toggle.querySelector('.theme-icon');

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('dark');
  icon.textContent = '☀️';
}

toggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  const isDark = body.classList.contains('dark');
  icon.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

const navLinks = document.querySelectorAll('.main-nav a');
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});

window.addEventListener('DOMContentLoaded', () => {
  document.documentElement.style.setProperty('color-scheme', body.classList.contains('dark') ? 'dark' : 'light');
});

const syncColorScheme = () => {
  document.documentElement.style.setProperty('color-scheme', body.classList.contains('dark') ? 'dark' : 'light');
};

body.addEventListener('transitionend', syncColorScheme);
