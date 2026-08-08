function login() {
  const email = document.getElementById("loginEmail");
  const password = document.getElementById("loginPassword");

  const emailErr = document.getElementById("loginEmailError");
  const passErr = document.getElementById("loginPasswordError");

  emailErr.textContent = "";
  passErr.textContent = "";

  if (email.value.trim() === "") {
    emailErr.textContent = "Email is required";
    return;
  }

  if (password.value.trim() === "") {
    passErr.textContent = "Password is required";
    return;
  }

  const users = JSON.parse(localStorage.getItem("aptech")) || [];

  const exist = users.some(
    user =>
      user.email === email.value.trim() &&
      user.password === password.value.trim()
  );

  if (!exist) {
    passErr.textContent = "Invalid email or password";
    return;
  }

  window.location.href = "home.html";
}

function register() {
  const username = document.getElementById("regUsername");
  const email = document.getElementById("regEmail");
  const password = document.getElementById("regPassword");

  const userErr = document.getElementById("regUserError");
  const emailErr = document.getElementById("regEmailError");
  const passErr = document.getElementById("regPassError");

  userErr.textContent = "";
  emailErr.textContent = "";
  passErr.textContent = "";

  if (username.value.trim() === "") {
    userErr.textContent = "Name is required";
    return;
  }

  if (email.value.trim() === "") {
    emailErr.textContent = "Email is required";
    return;
  }

  if (password.value.trim() === "") {
    passErr.textContent = "Password is required";
    return;
  }

  if (password.value.length < 8) {
    passErr.textContent = "Password must be at least 8 characters";
    return;
  }

  const capital = /[A-Z]/.test(password.value);
  const special = /[@!#$%^]/.test(password.value);

  if (!capital || !special) {
    passErr.textContent =
      "Password must contain 1 capital & 1 special character";
    return;
  }

  const users = JSON.parse(localStorage.getItem("aptech")) || [];
  const exist = users.some(user => user.email === email.value.trim());

  if (exist) {
    emailErr.textContent = "Email already exists";
    return;
  }

  users.push({
    username: username.value.trim(),
    email: email.value.trim(),
    password: password.value.trim()
  });

  localStorage.setItem("aptech", JSON.stringify(users));

  document.getElementById("container").classList.remove("active");
}


const container = document.getElementById("container");
const registerBtn = document.getElementById("registerBtn");
const loginBtn = document.getElementById("loginBtn");

registerBtn.onclick = () => container.classList.add("active");
loginBtn.onclick = () => container.classList.remove("active");



