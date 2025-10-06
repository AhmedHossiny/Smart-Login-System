 
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const profile = document.getElementById("profile");
const userInfo = document.getElementById("userInfo");
const formTitle = document.getElementById("formTitle");
 
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const logoutBtn = document.getElementById("logoutBtn");
const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

const errorMsg = document.getElementById("errorMsg");
const errorMsgSignup = document.getElementById("errorMsgSignup");

const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const signupName = document.getElementById("signupName");
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");


showSignup.addEventListener("click", () => {
  loginForm.style.display = "none";
  signupForm.style.display = "block";
  formTitle.textContent = "Create Account";
});

showLogin.addEventListener("click", () => {
  signupForm.style.display = "none";
  loginForm.style.display = "block";
  formTitle.textContent = "Smart Login System";
});

 
signupBtn.addEventListener("click", () => {
  const name = signupName.value.trim();
  const email = signupEmail.value.trim();
  const password = signupPassword.value.trim();

  if (name === "" || email === "" || password === "") {
    errorMsgSignup.textContent = "All inputs are required!";
    return;
  }

  const user = { name, email, password };
  localStorage.setItem("user", JSON.stringify(user));
  alert("Account created successfully!");
  
  signupForm.style.display = "none";
  loginForm.style.display = "block";
  formTitle.textContent = "Smart Login System";
  signupName.value = "";
  signupEmail.value = "";
  signupPassword.value = "";
  errorMsgSignup.textContent = "";
});


loginBtn.addEventListener("click", () => {
  const email = loginEmail.value.trim();
  const password = loginPassword.value.trim();

  if (email === "" || password === "") {
    errorMsg.textContent = "All inputs are required!";
    return;
  }

  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.email === email && user.password === password) {
    
    showProfile(user);
  } else {
    errorMsg.textContent = "Invalid email or password!";
  }
});


function showProfile(user) {
  loginForm.style.display = "none";
  signupForm.style.display = "none";
  profile.style.display = "block";
  formTitle.textContent = "Your Profile";

  userInfo.innerHTML = `
    <p><strong>Name:</strong> ${user.name}</p>
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>Password:</strong> ${user.password}</p>
  `;
}


logoutBtn.addEventListener("click", () => {
  profile.style.display = "none";
  loginForm.style.display = "block";
  formTitle.textContent = "Smart Login System";
  loginEmail.value = "";
  loginPassword.value = "";
  errorMsg.textContent = "";
});
