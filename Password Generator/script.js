const passwordEl = document.getElementById("password");
const lengthEl = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const strengthEl = document.getElementById("strength");

const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lower = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbol = "!@#$%^&*()_+{}[]<>?";

lengthEl.addEventListener("input", () => {
  lengthValue.textContent = lengthEl.value;
});

function generatePassword() {
  let chars = "";
  let password = "";

  if (uppercase.checked) chars += upper;
  if (lowercase.checked) chars += lower;
  if (numbers.checked) chars += number;
  if (symbols.checked) chars += symbol;

  if (chars === "") {
    alert("Select at least one option");
    return;
  }

  for (let i = 0; i < lengthEl.value; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  passwordEl.value = password;
  checkStrength(password);
}

function copyPassword() {
  if (!passwordEl.value) return;
  navigator.clipboard.writeText(passwordEl.value);
  alert("Password Copied!");
}

function checkStrength(password) {
  let strength = "Weak";
  let color = "red";

  if (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[0-9]/.test(password)
  ) {
    strength = "Medium";
    color = "orange";
  }

  if (
    password.length >= 12 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  ) {
    strength = "Strong";
    color = "lightgreen";
  }

  strengthEl.textContent = "Strength: " + strength;
  strengthEl.style.color = color;
}
