const VALID_USERNAME = "huanrose@gmail.com";
const VALID_PASSWORD = "123456";

const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (username === VALID_USERNAME && password === VALID_PASSWORD) {
    alert("Đăng nhập thành công!");
  } else {
    alert("Đăng nhập thất bại!");
  }
});