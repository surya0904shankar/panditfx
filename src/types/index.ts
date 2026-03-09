export interface Trade {
    id: string;
    date: string;
    status: 'win' | 'loss' | 'none';
    imageId: string | null;
    notes: string;
    timestamp: string;
    createdAt: number;
}

export interface DailyPnL {
    pnl: number;
}

export interface PnLData {
    [dateStr: string]: DailyPnL;
}
