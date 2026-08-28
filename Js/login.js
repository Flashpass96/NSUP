const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const username = document.getElementById("username");
const successMessage = document.querySelector(".success-message");
const loginForm = document.getElementById("loginForm");

togglePassword.addEventListener("click", function () {
  if(password.type === "password") {
    password.type = "text";
    togglePassword.classList.remove("fa-eye");
    togglePassword.classList.add("fa-eye-slash");
  } else {
    togglePassword.classList.add("fa-eye");
    togglePassword.classList.remove("fa-eye-slash");
    password.type = "password";
  }
});

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  if(username.value === "" || password.value === ""){
    alert("Please fill in both fields.");
    return;
  }
   successMessage.classList.add("show");

   setTimeout(function() {
    window.location = "dashboard.html";
  }, 1500);
});