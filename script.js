const form = document.getElementById('loginForm');
const errorMsg = document.getElementById('error-msg');

// Username dan password contoh
const validUsername = "admin";
const validPassword = "12345";

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  if (username === validUsername && password === validPassword) {
    alert("Login Berhasil!");
    window.location.href = "home.html"; // arahkan ke halaman lain setelah login
  } else {
    errorMsg.textContent = "Username atau password salah!";
  }
});
