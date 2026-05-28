import JSZip from 'jszip';
import { getAllImagesFromDB, clearAllImagesFromDB, saveImageObjectToDB } from './db';
import { getJSON, setJSON, TRADING_JOURNAL_KEY, TRADING_PNL_KEY } from './utils/storage';
import { downloadBlob } from './utils/imageUtils';

interface BackupMetadata {
    trades: any[];
    pnlData: any;
    version: string;
    timestamp: number;
}

export const exportData = async () => {
    try {
        const zip = new JSZip();

        const savedTrades = getJSON<any[]>(TRADING_JOURNAL_KEY) || [];
        const savedPnL = getJSON<any>(TRADING_PNL_KEY) || {};

        const metadata: BackupMetadata = {
            trades: savedTrades,
            pnlData: savedPnL,
            version: '2.0',
            timestamp: Date.now()
        };

        // Add JSON metadata to ZIP
        zip.file('data.json', JSON.stringify(metadata, null, 2));

        // Add images to ZIP
        const imagesDB = await getAllImagesFromDB();
        const imagesFolder = zip.folder('images');

        if (imagesFolder) {
            for (const img of imagesDB) {
                // Store image file as binary in the images folder
                imagesFolder.file(img.id, img.file);
            }
        }

        // Generate ZIP blob with compression and explicit MIME type
        const content = await zip.generateAsync({
            type: 'blob',
            mimeType: 'application/zip',
            compression: 'DEFLATE',
            compressionOptions: {
                level: 6
            }
        });

        // Trigger download
        const date = new Date().toISOString().split('T')[0];
        const filename = `trading_journal_backup_${date}.zip`;
        downloadBlob(content, filename);

        return true;
    } catch (error) {
        console.error('Export failed:', error);
        throw error;
    }
};

export const importData = async (file: File) => {
    try {
        const zip = await JSZip.loadAsync(file);

        // Read metadata
        const dataJson = await zip.file('data.json')?.async('string');
        if (!dataJson) throw new Error('Invalid backup: data.json mismatch');

        const metadata: BackupMetadata = JSON.parse(dataJson);

        // Restore localStorage
        setJSON(TRADING_JOURNAL_KEY, metadata.trades);
        setJSON(TRADING_PNL_KEY, metadata.pnlData);

        // Restore IndexedDB images
        await clearAllImagesFromDB();

        const imagesFolder = zip.folder('images');
        if (imagesFolder) {
            const imageObjects = imagesFolder.files;

            for (const [filename, zipFile] of Object.entries(imageObjects)) {
                // Skip directories if any
                if (zipFile.dir) continue;

                // Get the ID (strip path if needed)
                const imageId = filename.replace('images/', '');
                const imageBlob = await zipFile.async('blob');

                if (imageBlob) {
                    // Recreate File object from Blob
                    const restoredFile = new File([imageBlob], `image_${imageId}`, { type: 'image/png' });
                    await saveImageObjectToDB({
                        id: imageId,
                        file: restoredFile,
                        timestamp: Date.now()
                    });
                }
            }
        }

        return true;
    } catch (error) {
        console.error('Import failed:', error);
        throw error;
    }
};
