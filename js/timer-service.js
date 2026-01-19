import { infor } from './infor.js';
import {state} from './state.js';

let intervalId = null;

let startTimer = function(start) {
    stopTimer();
    intervalId = setInterval(() => {
    let delta = Date.now() - start;
    let seconds = 0;
    let minutes = 0;
    if (infor.isTime60) {
        seconds = 60 -  Math.floor((delta % (1000 * 60)) / 1000);
        if (seconds === 50) {
            stopTimer();
            state.finish = true;
        }
    } else {
        minutes = Math.floor((delta % (1000 * 60 * 60)) / (1000 * 60));
        seconds = Math.floor((delta % (1000 * 60)) / 1000);
        if (infor.typedWords === infor.text.length) {
            stopTimer();
            infor.time = minutes;
            state.finish = true;
        }
    }
    state.timer = {
        minutes: minutes,
        seconds: seconds
    }
    }, 1000);
}

function stopTimer() {
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }
}

function resetTimer() {
     stopTimer();
}

export {startTimer, resetTimer};
