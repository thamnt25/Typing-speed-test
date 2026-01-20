export function setResultView(screen, infor) {
      let content = `<div class="result-container">
        <div  class="completed-icon">
          <img src="${screen.img}">
        </div>
        <div class="result-message-container">
          <div class="text-content">${screen.title}</div>
          <div class="title">${screen.context}</div>
        </div>
          <div class="result-stats-row">
            <div>
              <span class="title">WPM:</span>
              <span class="value">${infor.wpm}</span>
            </div>
            <div>
              <span class="title">Accuracy:</span>
              <span class="value value-accuracy">${infor.accurency}%</span>
            </div>
            <div>
              <span class="title">Characters</span>
              <span class="value">${infor.correctWords} <span class="value">/</span><span class="value">${infor.typedWords}</span></span>
            </div>
          </div>
        <div class="footer-container">
          <button type="button" class="restart-btn" id='go-again'>
            <img src="../assets/images/icon-restart.svg"></img> Go Again
          </button> 
        </div>
      </div>`
      return content;
}