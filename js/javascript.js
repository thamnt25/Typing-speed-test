import {fetchData} from './data-service.js';
import {infor} from './infor.js';
import {isCorrectTyping, generateTextByLevel, chooseResultScreen, changeOperation} from './typing-controller.js';
import {startTimer} from './timer-service.js';
import {subscribe} from './state.js';
import {setResultView} from './result-view.js';

const URL = '../data.json';
const textContainer = document.querySelector('.text-container');
const accurencySpan = document.querySelector('.value-accuracy');
const startBtn = document.querySelector('.start-btn');
const keyArray = [",", ".", ";", ":", "'", "\"", " ", 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p',
    'z', 'x', 'c', 'v', 'b', 'n', 'm', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', 'Z', 'X', 'C', 'V', 'B', 'N', 'M'];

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
    let content = '';
    for (let i = 0; i < text.length; i ++) {
        content += `<span id=txt${i}>${text[i]}</span>`;
    }
    textContainer.innerHTML = content;
}

document.addEventListener('keyup', (event) => {
     const key = event.key;
      if (keyArray.includes(key)) {
            isCorrectTyping(key);
            updateAccuracyRate();
            updateWPM();
        }
})

function updateAccuracyRate () {
    accurencySpan.innerHTML = `${infor.accurency}%`

}

function updateWPM() {
    document.querySelector('#wpm').innerHTML = infor.wpm;
}

subscribe('finish', (value) => {
    if (value) {
        const screen = chooseResultScreen();
        const content = setResultView(screen, infor);
        document.querySelector('.main-content').innerHTML = content;
        document.querySelector('.footer-container').style.display = 'flex';
        document.querySelector('#bestscore').innerHTML = infor.maxWPM;
        }
});

subscribe('timer', ({ minutes, seconds }) => {
    updateTimerView(minutes, seconds)
}) 

function updateTimerView(minutes,seconds) {
    console.log(minutes, seconds);
    document.querySelector('.value-time').innerHTML = `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

startBtn.addEventListener('click', startTyping);

textContainer.addEventListener('click', startTyping);

document.querySelector('#btn-restart').addEventListener('click', () => {
    document.querySelectorAll('.wrong-text').forEach((span) => {
       span.classList.remove('wrong-text');
    });

    document.querySelectorAll('.correct-text').forEach((span) => {
       span.classList.remove('correct-text');
    });
    updateResetView();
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