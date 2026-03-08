import JSZip from 'jszip';
import { getAllImagesFromDB, clearAllImagesFromDB, saveImageObjectToDB } from './db';

interface BackupMetadata {
    trades: any[];
    pnlData: any;
    version: string;
    timestamp: number;
}

export const exportData = async () => {
    try {
        const zip = new JSZip();

        const savedTrades = localStorage.getItem('tradingJournal');
        const savedPnL = localStorage.getItem('tradingPnL');

        const metadata: BackupMetadata = {
            trades: savedTrades ? JSON.parse(savedTrades) : [],
            pnlData: savedPnL ? JSON.parse(savedPnL) : {},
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
        const url = URL.createObjectURL(content);
        const a = document.createElement('a');
        const date = new Date().toISOString().split('T')[0];
        const filename = `trading_journal_backup_${date}.zip`;

        a.style.display = 'none';
        a.href = url;
        a.download = filename;

        // Some browsers require the link to be in the DOM
        document.body.appendChild(a);
        a.click();

        // Cleanup with delay to ensure download starts
        setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 100);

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
        localStorage.setItem('tradingJournal', JSON.stringify(metadata.trades));
        localStorage.setItem('tradingPnL', JSON.stringify(metadata.pnlData));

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
