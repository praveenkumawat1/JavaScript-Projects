// Select all OTP inputs
const inputs = document.querySelectorAll(".otp input");
const timeText = document.getElementById("time");
const msg = document.getElementById("msg");

// Generate OTP
let otp = generateOTP();
console.log("OTP (demo):", otp);

// Auto focus & backspace logic
inputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    if (input.value && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" && !input.value && index > 0) {
      inputs[index - 1].focus();
    }
  });
});

// Verify OTP
function verifyOTP() {
  let userOTP = "";

  inputs.forEach((input) => {
    userOTP += input.value;
  });

  if (userOTP.length < 6) {
    msg.innerText = "Please enter complete OTP";
    msg.style.color = "red";
    return;
  }

  if (userOTP === otp) {
    msg.innerText = "OTP Verified ✅";
    msg.style.color = "green";
  } else {
    msg.innerText = "Wrong OTP ❌";
    msg.style.color = "red";
  }
}

// Resend Timer
let time = 30;
let timer = setInterval(() => {
  time--;
  timeText.innerText = time;

  if (time === 0) {
    clearInterval(timer);
    document.querySelector(
      ".resend"
    ).innerHTML = `<span onclick="resendOTP()">Resend OTP</span>`;
  }
}, 1000);

// Resend OTP function
function resendOTP() {
  otp = generateOTP();
  console.log("New OTP:", otp);
  msg.innerText = "New OTP sent";
  msg.style.color = "#2563eb";

  time = 30;
  document.querySelector(
    ".resend"
  ).innerHTML = `Resend OTP in <span id="time">30</span>s`;
  timeText.innerText = 30;

  timer = setInterval(() => {
    time--;
    timeText.innerText = time;
    if (time === 0) location.reload();
  }, 1000);
}

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
