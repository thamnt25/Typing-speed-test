export const infor = {
    text: '',
    index: 0,
    correctWords: 0,
    typedWords: 0,
    wpm: 0,
    level: 'easy',
    accurency: 100,
    maxWPM: 0,
    status: true, // true -> first time to try// false >=2 times
    isTime60: true,
    time: 1, // save typing time
    active: false
    
}

export const firstTestScreen = {
    img: '../assets/images/icon-completed.svg',
    title: 'Baseline Established!',
    context: 'You’ve set the bar. Now the real challenge begins—time to beat it.',
    btnText: 'Beat This Score'
}

export const highestScoreScreen = {
    img: '../assets/images/icon-completed.svg',
    title: 'High Score Smashed!',
    context: 'You’re getting faster. That was incredible typing.',
    btnText: 'Beat This Score'
}

export const resultScreen = {
    img: '../assets/images/icon-completed.svg',
    title: 'Test Complete!',
    context: 'Solid run. Keep pushing to beat your high score.',
    btnText: 'Go Again'
}