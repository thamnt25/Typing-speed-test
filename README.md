# Typing Speed Test

A typing speed test app that uses random passages of varying difficulty, shows real-time stats while typing, and saves your personal best + history across sessions.\

**Live Demo**: https://typingspeedtest2026.netlify.app/

![Design preview for the Typing Speed Test coding challenge](./preview.jpg)

## Features

- Passages are stored in a local `data.json` file and selected randomly by difficulty
- Start a test by clicking **Start** or by clicking the passage and typing
- Select difficulty: **Easy**, **Medium**, **Hard**
- Switch modes:
  - **Timed (60s)**: countdown timer with a 60-second limit
  - **Passage**: timer counts up with no time limit
- Restart anytime to load a new random passage from the selected difficulty
- Real-time stats while typing:
  - **WPM**
  - **Accuracy**
  - **Time**
- Visual typing feedback:
  - Correct characters highlight **green**
  - Errors highlight **red / underlined**
- Results screen after finishing:
  - WPM
  - Accuracy
  - Correct / incorrect character counts
- Personal best system:
  - Shows **“Baseline Established!”** on the first completed test
  - Shows **“High Score Smashed!”** + confetti when beating your personal best
  - Personal best persists across sessions via `localStorage`
- Responsive layout for different screen sizes
- Hover and focus states for all interactive elements
- Charts to visualize progress using Chart.js

## Built With

- HTML
- CSS
- JavaScript
- Chart.js

## Technical Notes

- **Proxy (real-time updates):** I wrapped the app’s state (time, WPM, accuracy) in a JavaScript `Proxy`. While the user types or the timer runs, updating state automatically updates the UI.
- **localStorage (persistence):** After each test, results are saved to `localStorage`. On page load, saved personal best and typing history are restored.
- **Chart.js (visualization):** Charts are generated from the saved history and updated after each completed test to show WPM/accuracy trends and percentage breakdowns.
  
## Project structure

```text
.
├── index.html
├── data.json
├── css/
│   └── style.css
└── js/
    ├── chart/
    │   └── chart-configuration.js
    ├── storage/
    │   ├── history.js
    │   └── userStorage.js
    ├── data-service.js
    ├── infor.js
    ├── javascript.js
    ├── state.js
    ├── timer-service.js
    └── typing-controller.js


