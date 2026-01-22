const STORAGE_KEY = 'typing_history_best';


export function getTypingHistory() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

export function setTypingHistory({date, wpm, accuracy}) {
    const data = getTypingHistory();
    data.push ({
        date: date,
        vwpm: wpm,
        accuracy: accuracy
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}