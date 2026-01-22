const STORAGE_KEY = 'typing_personal_best';

//store user status is first time using app or not true--> first time, false --> not the first time
const USER_STATUS= 'typing_user_status';

const TYPING_DATA = 'typing_data';


export function getPersonalBest() {
    const value = localStorage.getItem(STORAGE_KEY);
    return value ? Number(value) : 0;
}

export function setPersonalBest(max) {
    localStorage.setItem(STORAGE_KEY, max);
}

export function getUserStatus() {
    const status = localStorage.getItem(USER_STATUS);
    return status;
}

export function setUserStatus(status) {
    localStorage.setItem(STORAGE_KEY, status);
}

export function getTypingData() {
    const data = localStorage.getItem(TYPING_DATA);
    return data ? JSON.parse(data) : [];
}

export function setTypingData(data) {
    localStorage.setItem(TYPING_DATA, JSON.stringify(data));
}