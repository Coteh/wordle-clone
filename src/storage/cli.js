const {
    parseStoredJSON,
    restoreProgress,
    ATTEMPTS_KEY,
    LIVES_KEY,
    DAY_KEY,
    ENDED_KEY,
    PLAYED_BEFORE_KEY,
    PREFERENCES_KEY,
    WON_HARD_MODE_KEY,
} = require("./index");
const fs = require("fs");
const path = require("path");
const xdg = require("@folder/xdg");
const { STARTING_LIVES } = require("../consts");
const { getCurrentDay } = require("../datetime");

const dirs = xdg({
    subdir: "wordle-clone",
    resolve: (parentdir, ...args) => {
        return path.join(parentdir, ...args);
    },
});

const STATE_JSON_FILENAME = path.join(dirs.data, "state.json");
const PREFERENCES_JSON_FILENAME = path.join(dirs.config, "preferences.json");

const saveGame = (attempts, lives, ended, day, wonHardMode) => {
    overwriteState({
        [ATTEMPTS_KEY]: attempts,
        [LIVES_KEY]: lives,
        [ENDED_KEY]: ended,
        [DAY_KEY]: day,
        [WON_HARD_MODE_KEY]: wonHardMode,
    });
};

const savePreferences = (preferences) => {
    createDirectoryIfNotExist(dirs.config);
    fs.writeFileSync(PREFERENCES_JSON_FILENAME, JSON.stringify(preferences));
};

const readState = () => {
    if (!fs.existsSync(STATE_JSON_FILENAME)) return {};
    const state = parseStoredJSON(fs.readFileSync(STATE_JSON_FILENAME, "utf8"));
    return state && typeof state === "object" && !Array.isArray(state) ? state : {};
};

const loadGame = () => {
    const state = readState();
    return restoreProgress(
        state[ATTEMPTS_KEY],
        state[LIVES_KEY],
        state[ENDED_KEY],
        state[WON_HARD_MODE_KEY] ?? false,
        STARTING_LIVES
    );
};

const loadPreferences = () => {
    if (fs.existsSync(PREFERENCES_JSON_FILENAME)) {
        const jsonStr = fs.readFileSync(PREFERENCES_JSON_FILENAME);
        try {
            const json = JSON.parse(jsonStr);
            if (typeof json !== "object") {
                return {};
            }
            return json;
        } catch (e) {
            return {};
        }
    }
    return {};
};

const clearGame = () => {
    createDirectoryIfNotExist(dirs.data);
    fs.writeFileSync(STATE_JSON_FILENAME, "{}");
};

const clearPreferences = () => {
    createDirectoryIfNotExist(dirs.config);
    fs.writeFileSync(PREFERENCES_JSON_FILENAME, "{}");
};

const checkGameValidity = () => readState()[DAY_KEY] === getCurrentDay();

const checkFirstTime = () => readState()[PLAYED_BEFORE_KEY] !== true;

const setPlayedBefore = (status) => {
    overwriteState({
        [PLAYED_BEFORE_KEY]: status,
    });
};

const overwriteState = (newState) => {
    const json = Object.assign(readState(), newState);
    const jsonStr = JSON.stringify(json);
    createDirectoryIfNotExist(dirs.data);
    fs.writeFileSync(STATE_JSON_FILENAME, jsonStr);
};

const createDirectoryIfNotExist = (directory) => {
    if (!fs.existsSync(directory)) {
        fs.mkdirSync(directory, {
            recursive: true,
        });
    }
};

if (typeof process !== "undefined") {
    module.exports = {
        STATE_JSON_FILENAME,
        PREFERENCES_JSON_FILENAME,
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
