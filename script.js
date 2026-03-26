const correctUsername = "admin";
const correctPassword = "Admin@123";

let generatedOTP = "";
let attempts = 0;
let maxAttempts = 3;
let otpTimer;
let timeLeft = 30;

// PASSWORD STRENGTH CHECK
function checkStrength() {
    let pass = document.getElementById("password").value;
    let strengthText = document.getElementById("strength");

    if (pass.length < 5) {
        strengthText.innerText = "Weak 🔴";
    } else if (pass.match(/[A-Z]/) && pass.match(/[0-9]/)) {
        strengthText.innerText = "Strong 🟢";
    } else {
        strengthText.innerText = "Medium 🟡";
    }
}

// LOGIN FUNCTION
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let error = document.getElementById("loginError");

    if (attempts >= maxAttempts) {
        error.innerText = "🚫 Account Locked! Try later.";
        return;
    }

    if (user === "" || pass === "") {
        error.innerText = "All fields required!";
        return;
    }

    if (user === correctUsername && pass === correctPassword) {
        error.innerText = "";
        attempts = 0;

        generateOTP();
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("otpBox").style.display = "block";

    } else {
        attempts++;
        error.innerText = `Invalid credentials! Attempts left: ${maxAttempts - attempts}`;
    }
}

// GENERATE OTP
function generateOTP() {
    generatedOTP = Math.floor(1000 + Math.random() * 9000).toString();
    alert("OTP: " + generatedOTP); // simulate sending
    startTimer();
}

// OTP TIMER
function startTimer() {
    timeLeft = 30;
    document.getElementById("timer").innerText = `Expires in: ${timeLeft}s`;

    otpTimer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").innerText = `Expires in: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(otpTimer);
            generatedOTP = "";
            document.getElementById("timer").innerText = "OTP Expired!";
        }
    }, 1000);
}

// VERIFY OTP
function verifyOTP() {
    let userOTP = document.getElementById("otpInput").value;
    let error = document.getElementById("otpError");

    if (generatedOTP === "") {
        error.innerText = "OTP expired! Click resend.";
        return;
    }

    if (userOTP === generatedOTP) {
        clearInterval(otpTimer);
        document.getElementById("otpBox").style.display = "none";
        document.getElementById("successBox").style.display = "block";
    } else {
        error.innerText = "Incorrect OTP!";
    }
}

// RESEND OTP
function resendOTP() {
    generateOTP();
}