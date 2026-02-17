/**
 * Custom hook for localStorage with React state synchronization.
 */

import { useState, useCallback } from 'react';

const PREFIX = 'algonova_';

export function useLocalStorage(key, initialValue) {
    const prefixedKey = PREFIX + key;

    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = localStorage.getItem(prefixedKey);
            return item ? JSON.parse(item) : initialValue;
        } catch {
            return initialValue;
        }
    });

    const setValue = useCallback((value) => {
        try {
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);
            localStorage.setItem(prefixedKey, JSON.stringify(valueToStore));
        } catch (e) {
            console.error('useLocalStorage error:', e);
        }
    }, [prefixedKey, storedValue]);

    const removeValue = useCallback(() => {
        try {
            localStorage.removeItem(prefixedKey);
            setStoredValue(initialValue);
        } catch (e) {
            console.error('useLocalStorage remove error:', e);
        }
    }, [prefixedKey, initialValue]);

    return [storedValue, setValue, removeValue];
}
