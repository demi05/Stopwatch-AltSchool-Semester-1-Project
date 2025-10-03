const resetBtn = document.getElementById("clearButton");
const display = document.getElementById("stopwatchDisplay");
const toggleBtn = document.getElementById("toggleButton");

const aboutBtn = document.getElementById("about");
const stopwatchSection = document.getElementById("stopwatchSection");
const aboutSection = document.getElementById("aboutSection");
const backBtn = document.getElementById("backBtn");

let startTime;
let timerInterval;
let elapsedTime = 0;
let isRunning = false;

const formatTime = (time) => {
  const milliseconds = Math.floor((time % 1000) / 10);
  const seconds = Math.floor((time / 1000) % 60);
  const minutes = Math.floor((time / (1000 * 60)) % 60);
  const hours = Math.floor((time / (1000 * 60 * 60)) % 24);

  return (
    String(hours).padStart(2, "0") +
    ":" +
    String(minutes).padStart(2, "0") +
    ":" +
    String(seconds).padStart(2, "0") +
    "." +
    String(milliseconds).padStart(2, "0")
  );
};

function updateDisplay() {
  display.textContent = formatTime(elapsedTime);
}

function toggleStopwatch() {
  if (!isRunning) {
    isRunning = true;
    toggleBtn.textContent = "STOP";
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
      elapsedTime = Date.now() - startTime;
      updateDisplay();
    }, 10);
  } else {
    isRunning = false;
    toggleBtn.textContent = "START";
    clearInterval(timerInterval);
  }
}

function resetStopwatch() {
  clearInterval(timerInterval);
  isRunning = false;
  elapsedTime = 0;
  toggleBtn.textContent = "START";
  updateDisplay();
}

aboutBtn.addEventListener("click", () => {
  stopwatchSection.style.display = "none";
  aboutSection.style.display = "flex";
});

backBtn.addEventListener("click", () => {
  aboutSection.style.display = "none";
  stopwatchSection.style.display = "block";
});

toggleBtn.addEventListener("click", toggleStopwatch);
resetBtn.addEventListener("click", resetStopwatch);

updateDisplay();
