const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const triesText = document.getElementById("tries");
const statusText = document.getElementById("status");

const faceScan = document.getElementById("faceScan");
const countdownEl = document.getElementById("countdown");
const countText = document.getElementById("count");

const scanSound = document.getElementById("scanSound");
const bombSound = document.getElementById("bombSound");
const finalAlarm = document.getElementById("finalAlarm");

let tries = 10;


/* Enter Key Support */
[usernameInput, passwordInput].forEach(input => {
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") attemptLogin();
  });
});

loginBtn.addEventListener("click", attemptLogin);


function attemptLogin() {
  if (tries <= 0) return;

  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (!username || !password) {
    statusText.textContent = "Missing credentials";
    return;
  }

  tries--;
  triesText.textContent = tries;

  statusText.textContent = "Initializing system…";
  navigator.vibrate?.(100);

  // Fake initialization delay
  setTimeout(() => {
    statusText.textContent = "Analyzing credentials…";
  }, 800);

  setTimeout(() => {
    const accuracy = generatePasswordAccuracy(password);

    statusText.textContent =
      `User "${username}" verification: ${accuracy}%`;

    navigator.vibrate?.([100, 50, 100]);

    if (tries === 0) {
      setTimeout(initiateFaceScan, 1200);
    }
  }, 1600);
}


function initiateFaceScan() {
  faceScan.classList.remove("hidden");
  scanSound.play();

  setTimeout(() => {
    faceScan.querySelector("p").textContent = "FACE NOT FOUND";
    bombSound.play();
    startCountdown();
  }, 10000);
}

function startCountdown() {
  faceScan.classList.add("hidden");
  countdownEl.classList.remove("hidden");

  let count = 10;
  countText.textContent = count;

  const timer = setInterval(() => {
    count--;
    countText.textContent = count;
    navigator.vibrate?.(200);

    if (count === 0) {
      clearInterval(timer);
      triggerFinalLockdown();
    }
  }, 1000);
}

function triggerFinalLockdown() {
  document.body.classList.add("lockdown");
  finalAlarm.play();
}

/* Lightning Cursor */
document.addEventListener("mousemove", e => {
  const l = document.getElementById("lightning");
  l.style.left = e.pageX - 100 + "px";
  l.style.top = e.pageY - 100 + "px";
});

/* Matrix Effect */
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = "01";
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function drawMatrix() {
  ctx.fillStyle = "rgba(0,0,0,0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#00eaff";
  ctx.font = fontSize + "px monospace";

  drops.forEach((y, i) => {
    const text = letters[Math.floor(Math.random() * letters.length)];
    ctx.fillText(text, i * fontSize, y * fontSize);
    if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  });
}

setInterval(drawMatrix, 33);

function generatePasswordAccuracy(password) {
  // Base randomness
  let accuracy = Math.floor(Math.random() * 40) + 30; // 30–70%

  // Make it feel "smart"
  if (password.length > 8) accuracy += 10;
  if (/[A-Z]/.test(password)) accuracy += 5;
  if (/[0-9]/.test(password)) accuracy += 5;
  if (/[^A-Za-z0-9]/.test(password)) accuracy += 10;

  // Add chaos (prank factor)
  accuracy += Math.floor(Math.random() * 10) - 5;

  // Clamp 0–99
  accuracy = Math.max(0, Math.min(99, accuracy));

  return accuracy;
}

