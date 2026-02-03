let STORAGE_KEY = "studdyBuddyData";

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function loadState() {
    let data = localStorage.getItem(STORAGE_KEY);
    if (data !== null) {
        appState = JSON.parse(data);
    }
}

function restartState() {
    localStorage.removeItem(STORAGE_KEY);

    appState.tasks = [];
    appState.habits = [];
    appState.favorites = [];
    appState.settings.theme = "light";
    appState.currentPage = "dashboard";
}