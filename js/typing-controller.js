import {infor} from './infor.js';
import {firstTestScreen, highestScoreScreen, resultScreen} from './infor.js';
import {resetTimer} from './timer-service.js'

export function isCorrectTyping(letter) {
    let c = document.querySelector(`#txt${infor.index}`);
    infor.typedWords = infor.typedWords + 1;
    if (infor.text[infor.index] === letter) {
        c.classList.add('correct-text');
        infor.correctWords = infor.correctWords + 1;
    }
    else {
        c.classList.add('wrong-text');
    }
    calculateAccuracy();
    calculateWPM();
    infor.index = infor.index + 1;
}

export function generateTextByLevel(level) {
    const data = JSON.parse(localStorage.getItem('data'));
    const lstTextByLevel =  data[level];
    let i = getRandomInt(0, 10)
    let item = lstTextByLevel[i];
    infor.text = item["text"];
    return infor.text;
}

function getRandomInt(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
}

function calculateAccuracy () {
    let accuracyRate = (infor.correctWords / (infor.typedWords)) * 100;
    infor.accurency = accuracyRate % 1 === 0 ? accuracyRate : accuracyRate.toFixed(2);
}

function resetValue () {
    infor.correctWords = 0;
    infor.index = 0;
    infor.typedWords = 0;
    infor.correctWords = 0;
    infor.accurency = 100;
    infor.wpm = 0;
}

export function changeOperation() {
    resetValue();
    resetTimer();
}

function calculateWPM() {
    let wpm = (infor.typedWords)/ (infor.time * 5);
    infor.wpm = wpm % 1 === 0 ? wpm : wpm.toFixed(2);
}

export function chooseResultScreen() {
    if (infor.status) {
        infor.status = false;
        infor.maxWPM = infor.wpm;
        return firstTestScreen;
    } else {
        if (infor.wpm > infor.maxWPM) {
            infor.maxWPM = infor.wpm;
            return highestScoreScreen;
        } else {
            return resultScreen;
        }
    }
}
