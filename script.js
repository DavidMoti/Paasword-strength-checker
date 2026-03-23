// --------------------- script.js ---------------------

// Get DOM elements
const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("toggle-password");
const strengthText = document.getElementById("strength-text");
const strengthBar = document.getElementById("strength-bar");
const rules = {
  length: document.getElementById("length"),
  uppercase: document.getElementById("uppercase"),
  lowercase: document.getElementById("lowercase"),
  number: document.getElementById("number"),
  special: document.getElementById("special")
};

// --------------------- Eye Button Toggle ---------------------
toggleBtn.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleBtn.textContent = "🙈";
  } else {
    passwordInput.type = "password";
    toggleBtn.textContent = "👁";
  }
});

// --------------------- Password Strength Check ---------------------
passwordInput.addEventListener("input", () => {
  const password = passwordInput.value;

  // Check each rule
  const lengthValid = password.length >= 8;
  const uppercaseValid = /[A-Z]/.test(password);
  const lowercaseValid = /[a-z]/.test(password);
  const numberValid = /[0-9]/.test(password);
  const specialValid = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  // Update rules UI
  lengthValid ? rules.length.classList.add("valid") : rules.length.classList.remove("valid");
  uppercaseValid ? rules.uppercase.classList.add("valid") : rules.uppercase.classList.remove("valid");
  lowercaseValid ? rules.lowercase.classList.add("valid") : rules.lowercase.classList.remove("valid");
  numberValid ? rules.number.classList.add("valid") : rules.number.classList.remove("valid");
  specialValid ? rules.special.classList.add("valid") : rules.special.classList.remove("valid");

  // Calculate strength
  let strength = 0;
  if(lengthValid) strength++;
  if(uppercaseValid) strength++;
  if(lowercaseValid) strength++;
  if(numberValid) strength++;
  if(specialValid) strength++;

  // Update strength text and bar
  if(strength <= 2) {
    strengthText.textContent = "Strength: Weak";
    strengthBar.style.width = "20%";
    strengthBar.style.backgroundColor = "#ef4444"; // red
  } else if(strength === 3 || strength === 4) {
    strengthText.textContent = "Strength: Medium";
    strengthBar.style.width = "60%";
    strengthBar.style.backgroundColor = "#facc15"; // yellow
  } else if(strength === 5) {
    strengthText.textContent = "Strength: Strong";
    strengthBar.style.width = "100%";
    strengthBar.style.backgroundColor = "#22c55e"; // green
  } else {
    strengthText.textContent = "Strength:";
    strengthBar.style.width = "0%";
  }
});

// --------------------- Optional: Show Rules on Focus ---------------------
const rulesList = document.getElementById("rules");
passwordInput.addEventListener("focus", () => {
  rulesList.classList.add("show");
});

passwordInput.addEventListener("blur", () => {
  // Keep rules visible while typing, optionally hide after blur
  // rulesList.classList.remove("show"); // uncomment if you want it hidden on blur
});