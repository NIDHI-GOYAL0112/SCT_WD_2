let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let timer = null;
let lapCount = 1;

function start() {
  if (timer !== null) return; // prevents multiple timers
  timer = setInterval(updateTime, 10);
}

function pause() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  clearInterval(timer);
  timer = null;

  minutes = seconds = milliseconds = 0;
  lapCount = 1;

  document.getElementById("time").innerText = "00:00:00";
  document.getElementById("lapList").innerHTML = "";
}

function lap() {
  if (!timer) return;

  const lapTime = document.getElementById("time").innerText;
  const li = document.createElement("li");
  li.innerText = `Lap ${lapCount} - ${lapTime}`;
  document.getElementById("lapList").appendChild(li);
  lapCount++;
}

function updateTime() {
  milliseconds++;

  if (milliseconds === 100) {
    milliseconds = 0;
    seconds++;
  }

  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }

  document.getElementById("time").innerText =
    format(minutes) + ":" +
    format(seconds) + ":" +
    format(milliseconds);
}

function format(time) {
  return time < 10 ? "0" + time : time;
}