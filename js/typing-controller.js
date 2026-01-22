import {infor} from './infor.js';
import {fetchData} from './data-service.js';
import {firstTestScreen, highestScoreScreen, resultScreen} from './infor.js';
import {getPersonalBest, setPersonalBest, getUserStatus, setUserStatus, getTypingData, setTypingData} from './storage/userStorage.js'
import {resetAndStartTimer} from './timer-service.js'
import {state} from './state.js';
import {updateCharacter, textSpans} from './javascript.js'

const URL = '../data.json';

export function fetchTypingData() {
     if (!getTypingData().length) {
            try {
            fetchData(URL).then((response) => {
                if (response) {
                setTypingData(response);
            }
            });

        } catch (err) {
            console.error("Failed to fetch data:", err);
        }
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
    const lstTextByLevel =  data[level];
    let i = getRandomInt(0, 10)
    let item = lstTextByLevel[i];
    infor.text = item["text"];
    return infor.text;
}

export function getHighestScore() {
    return getPersonalBest();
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
    resetAndStartTimer();
}

function calculateWPM() {
    let wpm = (infor.typedWords)/ (infor.time/60 * 5);
    infor.wpm = wpm % 1 === 0 ? wpm : wpm.toFixed(2);
}

export function chooseResultScreen() {
    state.finish = false;
    let isMaxWpm = findingMaxWpm();
    if (infor.status) {
        infor.status = false;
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
    const maxValue = getPersonalBest();
    if (infor.wpm > maxValue) {
        setPersonalBest(infor.wpm);
        infor.maxWPM = infor.wpm;
        return true;
    } 
    return false;
}
