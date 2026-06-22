export interface Trade {
    id: string;
    date: string;
    status: 'win' | 'loss' | 'none';
    imageId: string | null;
    images?: string[];
    notes: string;
    timestamp: string;
    createdAt: number;
    voiceNoteId?: string | null;
}
