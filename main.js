const text = document.getElementById("text").innerText;
const input = document.getElementById("input");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const errorsEl = document.getElementById("errors");

let time = 60;
let started = false;
let timer;

input.addEventListener("input", () => {
  if (!started) {
    started = true;
    timer = setInterval(countDown, 1000);
  }

  checkText();
});

function countDown() {
  time--;
  timeEl.textContent = time;

  if (time === 0) {
    clearInterval(timer);
    input.disabled = true;
    calculateWPM();
  }
}

function checkText() {
  const inputText = input.value;
  let errors = 0;

  for (let i = 0; i < inputText.length; i++) {
    if (inputText[i] !== text[i]) {
      errors++;
    }
  }

  errorsEl.textContent = errors;
}

function calculateWPM() {
  const words = input.value.trim().split(" ").length;
  wpmEl.textContent = words;
}

function restart() {
  time = 60;
  started = false;
  input.value = "";
  input.disabled = false;
  timeEl.textContent = 60;
  wpmEl.textContent = 0;
  errorsEl.textContent = 0;
}
