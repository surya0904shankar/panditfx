export const getJSON = <T = unknown>(key: string): T | null => {
    if (typeof window === 'undefined') return null;
    try {
        const v = localStorage.getItem(key);
        if (!v) return null;
        return JSON.parse(v) as T;
    } catch (err) {
        console.error('getJSON parse error', key, err);
        return null;
    }
};

export const setJSON = (key: string, value: unknown): void => {
    if (typeof window === 'undefined') return;
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
        console.error('setJSON error', key, err);
    }
};

export const TEMPLATE_STORAGE_KEY = 'tradeNoteTemplates';
export const TRADING_JOURNAL_KEY = 'tradingJournal';
export const TRADING_PNL_KEY = 'tradingPnL';
export const APP_THEME_KEY = 'appTheme';

export default { getJSON, setJSON };
