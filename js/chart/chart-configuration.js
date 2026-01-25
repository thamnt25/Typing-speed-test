import {getTypingHistory } from "../storage/history.js";

let wpmLineChart = null;
let accuracyLineChart = null;
let dates = [];
let wmps = [0];
let accuracies = [0];
const formatter = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
});

const scales = {
          y: {
            // This targets the Y-axis
            grid: {
              display: false, // Hides all horizontal grid lines
            },
            border: {
              display: true,
              width: 2, // Removes the main axis border line if needed
              color: "#737373",
            },
          },
          x: {
            grid: {
              display: false, // Hides all horizontal grid lines
            },
            border: {
              display: true, // Removes the main axis border line if needed
              width: 2,
              color: "#737373",
            },
          },
        }

const title = {
            display: true,
            text: "Personal typing data overtime",
            align: 'start',
            color: "#737373",
            padding: {
              top: 10,
              bottom: 30,
            },
          }

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("exampleModal");
  modal.addEventListener("shown.bs.modal", (event) => {
    const wpmChart = document.getElementById("wpmChart");
    parseDataToArray();
    if (wpmLineChart ) {
      wpmLineChart.clear();
      wpmLineChart.destroy();
    }
    wpmLineChart = new Chart(wpmChart, {
      type: "line",
      data: {
        datasets: [
          {
            type: "line",
            label: "WMP",
            data: wmps,
            pointStyle: "circle",
            borderColor: "#118DFF",
            backgroundColor: "#118DFF",
            borderWidth: 2,
            fill: false,
            tension: 0.3,
          },
        ],
        labels: dates,
      },
      options: {
        plugins: {
          // title: title,
        },
        scales: scales
      },
    });
    const accurancyChart = document.getElementById("accurancyChart")
     if (accuracyLineChart ) {
      accuracyLineChart.clear();
      accuracyLineChart.destroy();
    }
     accuracyLineChart = new Chart(accurancyChart, {
      type: "line",
      data: {
        datasets: [
          {
            label: "Accurancy",
            data: accuracies,
            pointStyle: "circle",
            borderColor: "#E66D38",
            backgroundColor: "#E66D38",
            borderWidth: 2,
            fill: false,
            tension: 0.3,
          }
        ],
        labels: dates,
      },
      options: {
        plugins: {
          // title: title,
        },
        scales: scales
      },
    });
  });
});


function parseDataToArray() {
    const data = getTypingHistory();
    dates = [0];
    wmps = [0];
    accuracies = [0];
    data.forEach(item => {
        dates.push(formatter.format(new Date(item.date)));
        wmps.push(parseInt(item.wpm));
        accuracies.push(parseInt(item.accuracy))
    });
    dates = dates.slice(-5);
    wmps = wmps.slice(-5);
    accuracies = accuracies.slice(-5);

}