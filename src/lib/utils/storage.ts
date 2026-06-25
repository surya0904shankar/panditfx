export const getJSON = <T = unknown>(key: string): T | null => {
    if (typeof window === 'undefined') return null;
    const v = localStorage.getItem(key);
    if (!v) return null;

    try {
        return JSON.parse(v) as T;
    } catch (err) {
        // Backward compatibility: older versions may have stored string values as raw text.
        if (key === APP_THEME_KEY || key === VIEW_MODE_KEY || key === JOURNAL_LAYOUT_KEY) {
            return v as T;
        }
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
export const BACKTEST_TEMPLATES_KEY = 'panditfxBacktestTemplates';
export const BACKTEST_ENTRIES_KEY = 'panditfxBacktestEntries';
export const TRADING_PNL_KEY = 'tradingPnL';
export const APP_THEME_KEY = 'appTheme';
export const JOURNAL_LAYOUT_KEY = 'journalLayout';
export const JOURNAL_WORKSPACE_MODE_KEY = 'journalWorkspaceMode';
export const VIEW_MODE_KEY = 'viewMode';

export default { getJSON, setJSON };
