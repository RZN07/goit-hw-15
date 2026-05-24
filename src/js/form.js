// form.js — Task 2
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const saveBtn = document.getElementById('saveBtn');

// Load saved data on page load
const savedUsername = localStorage.getItem('formUsername');
const savedPassword = localStorage.getItem('formPassword');

if (savedUsername) usernameInput.value = savedUsername;
if (savedPassword) passwordInput.value = savedPassword;

// Save on button click
saveBtn.addEventListener('click', () => {
  localStorage.setItem('formUsername', usernameInput.value);
  localStorage.setItem('formPassword', passwordInput.value);
});
