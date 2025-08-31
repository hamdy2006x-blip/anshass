// Toggle Dark Mode
const button = document.getElementById('toggleTheme');
const body = document.body;

button.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
});

// Welcome Alert
window.addEventListener('load', () => {
  alert("Welcome to the Nuclear Energy Page!");
});