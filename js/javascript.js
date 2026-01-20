import {fetchData} from './data-service.js';
import {infor} from './infor.js';
import {isCorrectTyping, generateTextByLevel, chooseResultScreen, changeOperation} from './typing-controller.js';
import {startTimer} from './timer-service.js';
import {subscribe} from './state.js';
export const textSpans = [];

const URL = '../data.json';
const textContainer = document.querySelector('.text-container');
const accurencySpan = document.querySelector('.value-accuracy');
const resultContainer = document.querySelector('.result-container');
const mainContainer = document.querySelector('.main-container');
const completedImg = document.querySelector('.completed-icon img');
const wpmLive = document.querySelector('#wpm-live');
const timeLive = document.querySelector('.value-time');

const startBtn = document.querySelector('.start-btn');

window.addEventListener("load",  () => {
    if (!localStorage.getItem("data")) {
        try {
        fetchData(URL).then((response) => {
            if (response) {
            localStorage.setItem("data", JSON.stringify(response));
        }
        });

    } catch (err) {
        console.error("Failed to fetch data:", err);
    }
    }
    if (localStorage.getItem('data')) {
        infor.text = generateTextByLevel(infor.level);
        generateTextToTag(infor.text);
    }
});

document.querySelectorAll(".difficulty button").forEach ((btn) => {
    btn.addEventListener('click', () => {
        const activebtn = document.querySelector(".difficulty .active-button");
        if (activebtn != null && activebtn != undefined) {
            activebtn.classList.remove('active-button');
        }
        btn.classList.add('active-button');
        if (btn.value === "easy") {
            infor.level = "easy";
        } else if (btn.value === 'medium') {
            infor.level = 'medium';
        } else {
            infor.level = 'hard';
        }
        infor.text = generateTextByLevel(infor.level);
        generateTextToTag(infor.text);
        updateResetView();
    });
});

document.querySelectorAll(".mode button").forEach((btn) => {
    btn.addEventListener('click', () => {
        const activebtn = document.querySelector(".mode .active-button");
        if (activebtn != null && activebtn != undefined) {
            activebtn.classList.remove('active-button');
        } 
        btn.classList.add('active-button');
        btn.value === 'time60'? infor.isTime60 = true : infor.isTime60 = false;
        updateResetView();
    });
});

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

document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key.length !== 1) return;
    if (event.repeat) return;
 
    isCorrectTyping(key);
    updateAccuracyRate();
    updateWPM();
})

function updateAccuracyRate () {
    accurencySpan.innerHTML = `${infor.accurency}%`

}

function updateWPM() {
    wpmLive.innerHTML = infor.wpm;
}

subscribe('finish', (value) => {
    if (value) {
        const screen = chooseResultScreen();
        resultContainer.style.display='flex';
        mainContainer.style.display = 'none';
        completedImg.src = screen.img;
        document.querySelector('#result-title').innerHTML = screen.title;
        document.querySelector('#result-message').innerHTML = screen.context;
        document.querySelector('#wpm-result').innerHTML = infor.wpm;
        document.querySelector('#accuracy-result').innerHTML = infor.accurency;
        document.querySelector('#correct-chars').innerHTML = infor.correctWords;
        document.querySelector('#typed-chars').innerHTML = infor.typedWords;
        document.querySelector('.result-container .footer-container').style.display = 'flex';
        document.querySelector('#bestscore').innerHTML = infor.maxWPM;
        //document.querySelector('#go-again').textContent = screen.btnText;
        }
});

subscribe('timer', ({ minutes, seconds }) => {
    updateTimerView(minutes, seconds)
}) 

function updateTimerView(minutes,seconds) {
    timeLive.innerHTML = `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

startBtn.addEventListener('click', startTyping);

textContainer.addEventListener('click', startTyping);

document.querySelector('#btn-restart').addEventListener('click', () => {
    restartTest();
});

document.querySelector('#go-again').addEventListener('click', () => {
    resultContainer.style.display='none';
    mainContainer.style.display = 'block';
    restartTest();
});

function startTyping() {
    hideStartBtn();
    displayTypingContainer();
    startTimer(Date.now());
}

function displayTypingContainer() {
    textContainer.style.filter = 'unset';
    document.querySelector('.footer-container').style.display = 'flex';
    document.querySelector('.end-line').style.display = 'block';
}

function hideStartBtn() {
    document.querySelector('.start-btn-container').style.display = "none";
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