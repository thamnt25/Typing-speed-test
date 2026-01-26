import { infor } from "./infor.js";
import { state } from "./state.js";

let intervalId = null;

let startTimer = function (start) {
  if (infor.active) {
    stopTimer();
    intervalId = setInterval(() => {
      let delta = Date.now() - start;
      let seconds = 0;
      let minutes = 0;
      if (infor.isTime60) {
        seconds = 60 - Math.floor((delta % (1000 * 60)) / 1000);
        if (seconds === 53) {
          stopTimer();
          state.finish = true;
        }
      } else {
        minutes = Math.floor((delta % (1000 * 60 * 60)) / (1000 * 60));
        seconds = Math.floor((delta % (1000 * 60)) / 1000);
        if (infor.typedWords === infor.text.length) {
          stopTimer();
          state.finish = true;
        }
      }

      if (!state.finish) {
        state.timer = {
          minutes: minutes,
          seconds: seconds,
        };
        infor.time = minutes * 60 + seconds;
      }
    }, 1000);
  }
};

function stopTimer() {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

function resetAndStartTimer() {
  startTimer(Date.now());
}

export { startTimer, resetAndStartTimer };
