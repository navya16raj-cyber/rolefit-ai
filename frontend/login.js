function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  // Hardcoded HR credentials (for project demo)
  const HR_USER = "hradmin";
  const HR_PASS = "12345";

  if (username === HR_USER && password === HR_PASS) {
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("loggedUser", username);
    window.location.href = "index.html";
  } else {
    document.getElementById("msg").innerText = "Invalid username or password";
  }
}