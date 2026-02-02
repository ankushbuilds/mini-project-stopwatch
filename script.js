const countDownElement = document.getElementById("countDown");
const resetValueElement = document.querySelector(".resetValue");

let totalSeconds = 0;   // total seconds passed
let intervalId = null;  // interval reference
let lapCount = 1;       // lap counter

// Function to format seconds into HH:MM:SS
const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
};

// Function to start the timer
const startTimer = () => {
    if (intervalId) return; // prevent multiple intervals
    countDownElement.innerText = formatTime(totalSeconds); // initial display

    intervalId = setInterval(() => {
        totalSeconds++;
        countDownElement.innerText = formatTime(totalSeconds);
    }, 1000);
};

// Function to stop the timer and show stop time
const stopTimer = () => {
    showStopValue();
    clearInterval(intervalId);
    intervalId = null;
};

// Function to reset the timer
const resetTimer = () => {
    totalSeconds = 0;
    lapCount = 1;
    countDownElement.innerText = formatTime(totalSeconds);
    clearInterval(intervalId);
    intervalId = null;
    resetValueElement.innerHTML = ''; // optional: clear all lap times
};

// Function to show stop/lap time value
const showStopValue = () => {
    const newPara = document.createElement("p");
    newPara.innerText = `Lap ${lapCount++}: ${formatTime(totalSeconds)}`;
    resetValueElement.append(newPara);
};

// Function to clear all lap times
const clearTimeValue = () => {
    resetValueElement.innerHTML = '';
};

// Event listeners
document.querySelector(".start-btn").addEventListener("click", startTimer);
document.querySelector(".stop-btn").addEventListener("click", stopTimer);
document.querySelector(".reset-btn").addEventListener("click", resetTimer);
document.querySelector(".time-btn").addEventListener("click", showStopValue);
document.querySelector(".clear-btn").addEventListener("click", clearTimeValue);
