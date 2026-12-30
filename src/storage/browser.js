if (typeof process !== "undefined") {
    const storage = require("./index");
    parseStoredJSON = storage.parseStoredJSON;
    restoreProgress = storage.restoreProgress;
    ATTEMPTS_KEY = storage.ATTEMPTS_KEY;
    LIVES_KEY = storage.LIVES_KEY;
    DAY_KEY = storage.DAY_KEY;
    ENDED_KEY = storage.ENDED_KEY;
    PLAYED_BEFORE_KEY = storage.PLAYED_BEFORE_KEY;
    WON_HARD_MODE_KEY = storage.WON_HARD_MODE_KEY;
    PREFERENCES_KEY = storage.PREFERENCES_KEY;
    STARTING_LIVES = require("../consts").STARTING_LIVES;
}

const saveGame = (attempts, lives, ended, day, wonHardMode) => {
    window.localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts));
    window.localStorage.setItem(LIVES_KEY, lives);
    window.localStorage.setItem(ENDED_KEY, ended);
    window.localStorage.setItem(DAY_KEY, day);
    window.localStorage.setItem(WON_HARD_MODE_KEY, wonHardMode);
};

const savePreferences = (preferences) => {
    window.localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
};

const loadGame = () =>
    restoreProgress(
        parseStoredJSON(window.localStorage.getItem(ATTEMPTS_KEY)),
        parseStoredJSON(window.localStorage.getItem(LIVES_KEY)),
        parseStoredJSON(window.localStorage.getItem(ENDED_KEY)),
        parseStoredJSON(window.localStorage.getItem(WON_HARD_MODE_KEY) ?? "false"),
        STARTING_LIVES
    );

const loadPreferences = () => {
    try {
        const preferences = JSON.parse(window.localStorage.getItem(PREFERENCES_KEY));
        if (!preferences || typeof preferences !== "object") {
            return {};
        }
        return preferences;
    } catch {
        const fallback = {};
        savePreferences(fallback);
        return fallback;
    }
};

const clearGame = () => {
    window.localStorage.removeItem(ATTEMPTS_KEY);
    window.localStorage.removeItem(LIVES_KEY);
    window.localStorage.removeItem(DAY_KEY);
    window.localStorage.removeItem(WON_HARD_MODE_KEY);
};

const clearPreferences = () => {
    window.localStorage.removeItem(PREFERENCES_KEY);
};

const checkGameValidity = () => parseInt(window.localStorage.getItem(DAY_KEY)) === getCurrentDay();

const checkFirstTime = () => window.localStorage.getItem(PLAYED_BEFORE_KEY) !== "true";

const setPlayedBefore = (status) => window.localStorage.setItem(PLAYED_BEFORE_KEY, status);

if (typeof process !== "undefined") {
    module.exports = {
        saveGame,
        savePreferences,
        loadGame,
        loadPreferences,
        clearGame,
        clearPreferences,
        checkGameValidity,
        checkFirstTime,
        setPlayedBefore,
    };
}
