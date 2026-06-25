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

export type BacktestFieldType = 'text' | 'number' | 'select' | 'boolean' | 'date' | 'textarea';

export interface BacktestTemplateField {
    id: string;
    label: string;
    type: BacktestFieldType;
    options?: string[];
    required: boolean;
}

export interface BacktestTemplate {
    id: string;
    name: string;
    fields: BacktestTemplateField[];
    isDefault?: boolean;
    createdAt: number;
    updatedAt: number;
}

export interface BacktestEntry {
    id: string;
    templateId: string;
    tradeNumber?: number;
    values: Record<string, string | number | boolean>;
    notes: string;
    tags: string[];
    screenshotId: string | null;
    createdAt: number;
    updatedAt: number;
}
