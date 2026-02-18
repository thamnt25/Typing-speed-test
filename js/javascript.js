import { infor } from "./infor.js";
import {
  isCorrectTyping,
  generateTextByLevel,
  chooseResultScreen,
  changeOperation,
  fetchTypingData,
  getHighestScore,
  initializeUserVisit,
} from "./typing-controller.js";
import { startTimer } from "./timer-service.js";
import { subscribe } from "./state.js";
export const textSpans = [];

const textContainer = document.querySelector(".text-container");
const accuracySpan = document.querySelector(".value-accuracy");
const resultContainer = document.querySelector(".result-container");
const mainContainer = document.querySelector(".main-container");
const completedImg = document.querySelector(".completed-icon img");
const wpmLive = document.querySelector("#wpm-live");
const timeLive = document.querySelector(".value-time");
const bestScore = document.querySelector("#bestscore");
const startBtn = document.querySelector(".start-btn");

window.addEventListener("DOMContentLoaded", async () => {
  initializeUserVisit();
  await fetchTypingData();
  infor.text = generateTextByLevel(infor.level);
  generateTextToTag(infor.text);
  bestScore.innerHTML = getHighestScore();
});

document.querySelectorAll(".difficulty button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const activebtn = document.querySelector(".difficulty .active-button");
    if (activebtn != null && activebtn != undefined) {
      activebtn.classList.remove("active-button");
    }
    btn.classList.add("active-button");
    changeDifficulty(btn.value);
  });
});

function changeDifficulty(difficulty) {
  if (difficulty === "Easy") {
    infor.level = "easy";
  } else if (difficulty === "Medium") {
    infor.level = "medium";
  } else {
    infor.level = "hard";
  }
  infor.text = generateTextByLevel(infor.level);
  generateTextToTag(infor.text);
  updateResetView();
}

document.querySelectorAll(".mode button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const activebtn = document.querySelector(".mode .active-button");
    if (activebtn != null && activebtn != undefined) {
      activebtn.classList.remove("active-button");
    }
    btn.classList.add("active-button");
    changeMode(btn.value);
  });
});

function changeMode(mode) {
  mode === "Timed (60s)" ? (infor.isTime60 = true) : (infor.isTime60 = false);
  updateResetView();
}

//DocumentFragment

function generateTextToTag(text) {
  textContainer.innerHTML = "";
  textSpans.length = 0;

  for (let i = 0; i < text.length; i++) {
    const span = document.createElement("span");
    span.textContent = text[i];
    textContainer.appendChild(span);
    textSpans.push(span);
  }
}

export function updateCharacter(index, isCorrect) {
  const span = textSpans[index];
  span.classList.add(isCorrect ? "correct-text" : "wrong-text");
}

document.addEventListener("keydown", (event) => {
  const key = event.key;
  if (key.length !== 1) return;
  if (event.repeat) return;

  isCorrectTyping(key);
  updateAccuracyRate();
  updateWPM();
});

function updateAccuracyRate() {
  accuracySpan.innerHTML = `${infor.accuracy}%`;
}

function updateWPM() {
  wpmLive.innerHTML = infor.wpm;
}

subscribe("finish", (value) => {
  if (value) {
    const screen = chooseResultScreen();
    resultContainer.style.display = "flex";
    mainContainer.style.display = "none";
    completedImg.src = screen.img;
    document.querySelector("#result-title").innerHTML = screen.title;
    document.querySelector("#result-message").innerHTML = screen.context;
    document.querySelector("#wpm-result").innerHTML = infor.wpm;
    document.querySelector("#accuracy-result").innerHTML = infor.accuracy;
    document.querySelector("#correct-chars").innerHTML = infor.correctWords;
    document.querySelector("#typed-chars").innerHTML = infor.typedWords;
    document.querySelector(
      ".result-container .footer-container",
    ).style.display = "flex";
    bestScore.innerHTML = infor.maxWPM;
    //document.querySelector('#go-again').textContent = screen.btnText;
  }
});

subscribe("timer", ({ minutes, seconds }) => {
  updateTimerView(minutes, seconds);
});

function updateTimerView(minutes, seconds) {
  timeLive.innerHTML = `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

startBtn.addEventListener("click", startTyping);

textContainer.addEventListener("click", startTyping);

document.querySelector("#btn-restart").addEventListener("click", () => {
  restartTest();
});

document.querySelector("#go-again").addEventListener("click", () => {
  resultContainer.style.display = "none";
  mainContainer.style.display = "block";
  restartTest();
});

function startTyping() {
  infor.active = true;
  hideStartBtn();
  displayTypingContainer();
  startTimer(Date.now());
}

function displayTypingContainer() {
  textContainer.style.filter = "unset";
  document.querySelector(".footer-container").style.display = "flex";
  document.querySelector(".end-line").style.display = "block";
}

function hideStartBtn() {
  document.querySelector(".start-btn-container").style.display = "none";
}

function updateResetView() {
  changeOperation();
  updateWPM();
  updateAccuracyRate();
}

function restartTest() {
  infor.text = generateTextByLevel(infor.level);
  generateTextToTag(infor.text);
  updateResetView();
}

const difficultydropdown = document.querySelector("#difficulty-dropdown");
const difficultybutton = difficultydropdown.querySelector("button");
const difficultyradios = difficultydropdown.querySelectorAll(
  "input[type='radio']",
);

difficultyradios.forEach((radio) => {
  radio.addEventListener("change", () => {
    difficultybutton.textContent = radio.value;
    changeDifficulty(radio.value);
    // close dropdown
    const instance = bootstrap.Dropdown.getInstance(difficultybutton);
    instance.hide();
  });
});

const modedropdown = document.querySelector("#mode-dropdown");
const button = modedropdown.querySelector("button");
const radios = modedropdown.querySelectorAll("input[type='radio']");

radios.forEach((radio) => {
  radio.addEventListener("change", () => {
    button.textContent = radio.value;
    changeMode(radio.value);
    // close dropdown
    const instance = bootstrap.Dropdown.getInstance(button);
    instance.hide();
  });
});
