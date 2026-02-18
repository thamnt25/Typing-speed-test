import { infor } from "./infor.js";
import { fetchData } from "./data-service.js";
import { firstTestScreen, highestScoreScreen, resultScreen } from "./infor.js";
import {
  getPersonalBest,
  setPersonalBest,
  getUserStatus,
  setUserStatus,
  getTypingData,
  setTypingData,
} from "./storage/userStorage.js";
import { setTypingHistory, getTypingHistory } from "./storage/history.js";
import { resetAndStartTimer } from "./timer-service.js";
import { state } from "./state.js";
import { updateCharacter, textSpans } from "./javascript.js";

const URL = "../data.json";

export async function fetchTypingData() {
  if (getTypingData().length) return;

  try {
    const response = await fetchData(URL);
    if (response) {
      setTypingData(response);
    }
  } catch (err) {
    console.error("Failed to fetch data:", err);
  }
}

export function isCorrectTyping(letter) {
  const c = textSpans[infor.index];
  const expected = infor.text[infor.index];
  const isCorrect = letter === expected;

  infor.typedWords++;
  if (isCorrect) {
    infor.correctWords++;
  }
  updateCharacter(infor.index, isCorrect);
  calculateAccuracy();
  calculateWPM();
  infor.index++;
}

export function generateTextByLevel(level) {
  const data = getTypingData();
  const lstTextByLevel = data[level];
  let i = Math.floor(Math.random() * 10 + 0);
  let item = lstTextByLevel[i];
  infor.text = item["text"];
  return infor.text;
}

export function getHighestScore() {
  return getPersonalBest();
}

export function initializeUserVisit() {
  if (!getUserStatus()) {
    setUserStatus(true);
  }
}

export function initializeHighestScore() {
  if (!getPersonalBest()) {
    setPersonalBest(0);
  }
}

function calculateAccuracy() {
  let accuracyRate = (infor.correctWords / infor.typedWords) * 100;
  //infor.accuracy =
    //accuracyRate % 1 === 0 ? accuracyRate : accuracyRate.toFixed(2);
    infor.accuracyRate = accuracyRate.toFixed(2);
}

function resetValue() {
  infor.correctWords = 0;
  infor.index = 0;
  infor.typedWords = 0;
  infor.correctWords = 0;
  infor.accuracy = '100.00';
  infor.wpm = '0.00';
}

export function changeOperation() {
  resetValue();
  resetAndStartTimer();
}

function calculateWPM() {
  let wpm = infor.typedWords / ((infor.time / 60) * 5);
  //infor.wpm = wpm % 1 === 0 ? wpm : wpm.toFixed(2);
  infor.wpm = wpm.toFixed(2);
}

export function chooseResultScreen() {
  state.finish = false;
  let isMaxWpm = findingMaxWpm();
  setTypingHistory(Date.now(), infor.wpm, infor.accuracy);
  if (getUserStatus() === "true") {
    setUserStatus(false);
    return firstTestScreen;
  } else {
    if (isMaxWpm) {
      return highestScoreScreen;
    } else {
      return resultScreen;
    }
  }
}

function findingMaxWpm() {
  infor.maxWPM = getPersonalBest();
  if (infor.wpm > infor.maxWPM) {
    setPersonalBest(infor.wpm);
    infor.maxWPM = infor.wpm;
    return true;
  }
  return false;
}
