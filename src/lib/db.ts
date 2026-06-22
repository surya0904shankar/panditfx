export const openDB = (): Promise<IDBDatabase> => {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open('TradingJournalDB', 2);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve(request.result);

        request.onupgradeneeded = (event) => {
            const db = (event.target as IDBOpenDBRequest).result;
            if (!db.objectStoreNames.contains('images')) {
                db.createObjectStore('images', { keyPath: 'id' });
            }
            if (!db.objectStoreNames.contains('voiceNotes')) {
                db.createObjectStore('voiceNotes', { keyPath: 'id' });
            }
        };
    });
};

/* ── Voice note helpers ─────────────────────────────────────────── */

export const saveVoiceNoteToDB = async (id: string, blob: Blob): Promise<void> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['voiceNotes'], 'readwrite');
        const store = transaction.objectStore('voiceNotes');
        const request = store.put({ id, blob, timestamp: Date.now() });
        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve();
    });
};

export const getVoiceNoteFromDB = async (id: string): Promise<Blob | null> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['voiceNotes'], 'readonly');
        const store = transaction.objectStore('voiceNotes');
        const request = store.get(id);
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            resolve(request.result ? (request.result.blob as Blob) : null);
        };
    });
};

export const deleteVoiceNoteFromDB = async (id: string): Promise<void> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['voiceNotes'], 'readwrite');
        const store = transaction.objectStore('voiceNotes');
        const request = store.delete(id);
        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve();
    });
};

export const saveImageToDB = async (id: string, file: File): Promise<void> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['images'], 'readwrite');
        const store = transaction.objectStore('images');
        const request = store.put({ id, file, timestamp: Date.now() });

        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve();
    });
};

export const getImageFromDB = async (id: string): Promise<File | null> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['images'], 'readonly');
        const store = transaction.objectStore('images');
        const request = store.get(id);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            if (request.result) {
                resolve(request.result.file);
            } else {
                resolve(null);
            }
        };
    });
};

export const deleteImageFromDB = async (id: string): Promise<void> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['images'], 'readwrite');
        const store = transaction.objectStore('images');
        const request = store.delete(id);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve();
    });
};
export const getAllImagesFromDB = async (): Promise<{ id: string, file: File, timestamp: number }[]> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['images'], 'readonly');
        const store = transaction.objectStore('images');
        const request = store.getAll();

        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve(request.result);
    });
};

export const clearAllImagesFromDB = async (): Promise<void> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['images'], 'readwrite');
        const store = transaction.objectStore('images');
        const request = store.clear();

        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve();
    });
};

export const saveImageObjectToDB = async (imageObj: { id: string, file: File, timestamp: number }): Promise<void> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['images'], 'readwrite');
        const store = transaction.objectStore('images');
        const request = store.put(imageObj);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve();
    });
};
