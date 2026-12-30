const PREFIX = "wc_";
const ATTEMPTS_KEY = PREFIX + "attempts";
const LIVES_KEY = PREFIX + "lives";
const DAY_KEY = PREFIX + "day";
const ENDED_KEY = PREFIX + "ended";
const PLAYED_BEFORE_KEY = PREFIX + "played_before";
const PREFERENCES_KEY = PREFIX + "preferences";
const WON_HARD_MODE_KEY = PREFIX + "won_hard_mode";

const parseStoredJSON = (value) => {
    try {
        return JSON.parse(value);
    } catch {
        return undefined;
    }
};

const restoreProgress = (attempts, lives, ended, wonHardMode, startingLives) => {
    const validEntry = (entry) =>
        entry &&
        typeof entry.letter === "string" &&
        /^[a-z]$/.test(entry.letter) &&
        typeof entry.correct === "boolean" &&
        typeof entry.within === "boolean";

    if (
        !Array.isArray(attempts) ||
        attempts.length > startingLives ||
        !attempts.every((row) => Array.isArray(row) && row.length === 5 && row.every(validEntry)) ||
        !Number.isInteger(lives) ||
        lives < 0 ||
        lives > startingLives ||
        typeof ended !== "boolean" ||
        typeof wonHardMode !== "boolean" ||
        (!ended && (lives === 0 || attempts.length !== startingLives - lives)) ||
        (ended && attempts.length === 0)
    ) {
        return { attempts: [], lives: startingLives, ended: false, wonHardMode: false };
    }
    return { attempts, lives, ended, wonHardMode };
};

if (typeof process !== "undefined") {
    module.exports = {
        parseStoredJSON,
        restoreProgress,
        ATTEMPTS_KEY,
        LIVES_KEY,
        DAY_KEY,
        ENDED_KEY,
        PLAYED_BEFORE_KEY,
        PREFERENCES_KEY,
        WON_HARD_MODE_KEY,
    };
}
