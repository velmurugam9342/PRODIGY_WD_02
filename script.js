let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let timer = false;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

// Start
document.getElementById("startBtn").onclick = function () {
    timer = true;
    runStopwatch();
};

// Pause
document.getElementById("pauseBtn").onclick = function () {
    timer = false;
};

// Reset
document.getElementById("resetBtn").onclick = function () {
    timer = false;
    milliseconds = 0;
    seconds = 0;
    minutes = 0;
    display.innerHTML = "00:00:00";
    lapList.innerHTML = "";
};

// Lap
document.getElementById("lapBtn").onclick = function () {
    if (timer) {
        let lapTime = display.innerHTML;
        let li = document.createElement("li");
        li.innerHTML = "Lap: " + lapTime;
        lapList.appendChild(li);
    }
};

// Stopwatch Function
function runStopwatch() {
    if (timer) {
        milliseconds++;

        if (milliseconds === 100) {
            seconds++;
            milliseconds = 0;
        }
        if (seconds === 60) {
            minutes++;
            seconds = 0;
        }

        let min = minutes < 10 ? "0" + minutes : minutes;
        let sec = seconds < 10 ? "0" + seconds : seconds;
        let ms = milliseconds < 10 ? "0" + milliseconds : milliseconds;

        display.innerHTML = `${min}:${sec}:${ms}`;

        setTimeout(runStopwatch, 10);
    }
}

const themeBtn = document.getElementById("themeBtn");
let theme = localStorage.getItem("theme") || "dark";

setTheme(theme);

themeBtn.onclick = () => {
    theme = theme === "dark" ? "light" : "dark";
    setTheme(theme);
};

function setTheme(mode) {
    document.body.className = mode;
    localStorage.setItem("theme", mode);

    themeBtn.textContent = mode === "dark" ? "☀ Light Mode" : "🌙 Dark Mode";
}
