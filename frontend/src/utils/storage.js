/**
 * LocalStorage utility functions.
 * Provides type-safe get/set/remove operations with JSON serialization.
 */

const PREFIX = 'algonova_';

/**
 * Get a value from localStorage with JSON parsing.
 * @param {string} key - Storage key
 * @param {*} defaultValue - Default value if key doesn't exist
 * @returns {*} The stored value or defaultValue
 */
export function getItem(key, defaultValue = null) {
    try {
        const item = localStorage.getItem(PREFIX + key);
        return item ? JSON.parse(item) : defaultValue;
    } catch {
        return defaultValue;
    }
}

/**
 * Set a value in localStorage with JSON serialization.
 * @param {string} key - Storage key
 * @param {*} value - Value to store
 */
export function setItem(key, value) {
    try {
        localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch (e) {
        console.error('LocalStorage setItem error:', e);
    }
}

/**
 * Remove an item from localStorage.
 * @param {string} key - Storage key
 */
export function removeItem(key) {
    localStorage.removeItem(PREFIX + key);
}

/**
 * Get all stored interview attempts.
 */
export function getInterviewHistory() {
    return getItem('interview_history', []);
}

/**
 * Add an interview attempt to history.
 */
export function addInterviewAttempt(attempt) {
    const history = getInterviewHistory();
    history.unshift({ ...attempt, timestamp: new Date().toISOString() });
    // Keep last 50 attempts
    setItem('interview_history', history.slice(0, 50));
}

/**
 * Get all DSA practice history.
 */
export function getDSAHistory() {
    return getItem('dsa_history', []);
}

/**
 * Add a DSA practice attempt to history.
 */
export function addDSAAttempt(attempt) {
    const history = getDSAHistory();
    history.unshift({ ...attempt, timestamp: new Date().toISOString() });
    setItem('dsa_history', history.slice(0, 50));
}

/**
 * Get theme preference.
 */
export function getTheme() {
    return getItem('theme', 'dark');
}

/**
 * Set theme preference.
 */
export function setTheme(theme) {
    setItem('theme', theme);
}

/**
 * Get dashboard stats.
 */
export function getStats() {
    const interviews = getInterviewHistory();
    const dsa = getDSAHistory();

    const totalSessions = interviews.length + dsa.length;
    const avgScore = totalSessions > 0
        ? Math.round(
            [...interviews, ...dsa]
                .filter(a => a.score != null)
                .reduce((sum, a) => sum + a.score, 0) /
            Math.max([...interviews, ...dsa].filter(a => a.score != null).length, 1)
        )
        : 0;

    return {
        totalSessions,
        interviewSessions: interviews.length,
        dsaSessions: dsa.length,
        avgScore,
        recentActivity: [...interviews, ...dsa]
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .slice(0, 10)
    };
}
