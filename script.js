const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const goToRegister = document.getElementById("goToRegister");
const goToLogin = document.getElementById("goToLogin");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const statusMessage = document.getElementById("statusMessage");

function setStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.className = isError ? "status-message error" : "status-message";
}

function switchView(mode) {
  const isLogin = mode === "login";

  loginTab.classList.toggle("active", isLogin);
  registerTab.classList.toggle("active", !isLogin);
  loginTab.setAttribute("aria-selected", String(isLogin));
  registerTab.setAttribute("aria-selected", String(!isLogin));

  loginForm.classList.toggle("active", isLogin);
  registerForm.classList.toggle("active", !isLogin);

  setStatus("");
}

function getUsers() {
  return JSON.parse(localStorage.getItem("project3_users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("project3_users", JSON.stringify(users));
}

loginTab.addEventListener("click", () => switchView("login"));
registerTab.addEventListener("click", () => switchView("register"));
goToRegister.addEventListener("click", () => switchView("register"));
goToLogin.addEventListener("click", () => switchView("login"));

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const password = document.getElementById("regPassword").value;

  if (!name || !email || password.length < 6) {
    setStatus("Enter your name, valid email, and a 6+ character password.", true);
    return;
  }

  const users = getUsers();
  const alreadyExists = users.some((user) => user.email === email);

  if (alreadyExists) {
    setStatus("An account with that email already exists.", true);
    return;
  }

  users.push({ name, email, password });
  saveUsers(users);
  registerForm.reset();
  switchView("login");
  setStatus("Account created! Log in with your email and password.");
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;

  const users = getUsers();
  const matchedUser = users.find(
    (user) => user.email === email && user.password === password
  );

  if (!matchedUser) {
    setStatus("Invalid email or password.", true);
    return;
  }

  loginForm.reset();
  setStatus("Welcome back, " + matchedUser.name + "!");
});