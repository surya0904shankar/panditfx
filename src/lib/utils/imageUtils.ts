import { getImageFromDB } from '../db';

export const createObjectURL = (blob: Blob): string => {
    return URL.createObjectURL(blob);
};

export const revokeObjectURL = (url?: string | null) => {
    try {
        if (url && url.startsWith && url.startsWith('blob:')) {
            URL.revokeObjectURL(url);
        }
    } catch (err) {
        // ignore
    }
};

export const downloadBlob = (blob: Blob, filename: string) => {
    const url = createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
        document.body.removeChild(a);
        revokeObjectURL(url);
    }, 150);
};

export const getImageUrlFromDB = async (id: string): Promise<string | null> => {
    try {
        const file = await getImageFromDB(id);
        if (!file) return null;
        return createObjectURL(file);
    } catch (err) {
        console.error('getImageUrlFromDB error', err);
        return null;
    }
};

export default { createObjectURL, revokeObjectURL, downloadBlob, getImageUrlFromDB };
