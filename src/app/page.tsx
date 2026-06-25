'use client';

import React, { useState, useEffect, useRef } from 'react';
import Header, { JournalWorkspaceMode, ViewMode } from '../components/Header/Header';
import DashboardView from '../components/Views/DashboardView';
import JournalView from '../components/Views/JournalView';
import TradeDialog from '../components/TradeDialog/TradeDialog';
import SettingsDialog from '../components/SettingsDialog/SettingsDialog';
import Footer from '../components/Footer/Footer';
import { Trade } from '../types';
import { saveImageToDB, deleteImageFromDB, saveVoiceNoteToDB, getVoiceNoteFromDB, deleteVoiceNoteFromDB } from '../lib/db';
import { X, ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Upload } from 'lucide-react';
import {
    AppContainer,
    Container,
    FullScreenOverlay,
    FullScreenImage,
    CloseButton,
    DragOverlay,
    DragOverlayContent,
    DragOverlayTitle,
    DragOverlayDescription
} from './page.styles';
import { getJSON, setJSON, TRADING_JOURNAL_KEY, APP_THEME_KEY, VIEW_MODE_KEY, JOURNAL_WORKSPACE_MODE_KEY } from '../lib/utils/storage';
import { createObjectURL, revokeObjectURL, getImageUrlFromDB } from '../lib/utils/imageUtils';

export default function Home() {
    const [trades, setTrades] = useState<Trade[]>([]);
    const [viewMode, setViewMode] = useState<ViewMode>(() => {
        if (typeof window === 'undefined') return 'table';

        const savedViewMode = getJSON<ViewMode>(VIEW_MODE_KEY);
        return savedViewMode === 'table' || savedViewMode === 'post' ? savedViewMode : 'table';
    });
    const [journalWorkspaceMode, setJournalWorkspaceMode] = useState<JournalWorkspaceMode>(() => {
        if (typeof window === 'undefined') return 'journal';

        const savedWorkspaceMode = getJSON<JournalWorkspaceMode>(JOURNAL_WORKSPACE_MODE_KEY);
        return savedWorkspaceMode === 'journal' || savedWorkspaceMode === 'backtest' ? savedWorkspaceMode : 'journal';
    });
    const [showDialog, setShowDialog] = useState(false);
    const [editingTradeId, setEditingTradeId] = useState<string | null>(null);
    const [fullScreenImage, setFullScreenImage] = useState<string | null>(null);
    const [fullScreenIndex, setFullScreenIndex] = useState<number | null>(null);
    const [notesExpanded, setNotesExpanded] = useState(true);
    const [selectedFiles, setSelectedFiles] = useState<File[] | null>(null);
    const [imageUrls, setImageUrls] = useState<Record<string, string>>({});
    const [voiceBlob, setVoiceBlob] = useState<Blob | null>(null);
    const [voiceUrls, setVoiceUrls] = useState<Record<string, string>>({});
    const [showSettings, setShowSettings] = useState(false);
    const [currentTheme, setCurrentTheme] = useState('aurora');
    const [isDragging, setIsDragging] = useState(false);
    const dragCounter = useRef(0);

    const [formData, setFormData] = useState<{ status: 'win' | 'loss' | 'none'; image: string; notes: string }>({
        status: 'none',
        image: '',
        notes: ''
    });

    const collectClientDeviceInfo = async () => {
        const userAgentData = (navigator as any).userAgentData;
        const highEntropyValues = userAgentData?.getHighEntropyValues
            ? await userAgentData.getHighEntropyValues([
                'architecture',
                'bitness',
                'fullVersionList',
                'model',
                'platform',
                'platformVersion',
                'wow64',
            ]).catch(() => null)
            : null;

        return {
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            vendor: navigator.vendor,
            mobile: Boolean(userAgentData?.mobile),
            brands: userAgentData?.brands || [],
            highEntropyValues,
            screen: typeof window !== 'undefined' ? {
                width: window.screen.width,
                height: window.screen.height,
                availWidth: window.screen.availWidth,
                availHeight: window.screen.availHeight,
                colorDepth: window.screen.colorDepth,
                pixelDepth: window.screen.pixelDepth,
                devicePixelRatio: window.devicePixelRatio,
            } : null,
        };
    };

    const saveTradeUserAgent = async (tradeId: string) => {
        try {
            const clientDevice = typeof navigator !== 'undefined' ? await collectClientDeviceInfo() : null;
            const response = await fetch('/api/trade-user-agent', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    tradeId,
                    userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
                    clientDevice,
                }),
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error('Failed to save user-agent data:', errorText);
            }
        } catch (error) {
            console.error('Error saving user-agent data:', error);
        }
    };

    // Hydration handling for localStorage
    const [mounted, setMounted] = useState(false);

    const loadData = () => {
        const savedTrades = getJSON<any[]>(TRADING_JOURNAL_KEY);
        if (savedTrades) setTrades(savedTrades);
        else setTrades([]);

        const savedTheme = getJSON<string>(APP_THEME_KEY);
        if (savedTheme) setCurrentTheme(savedTheme);

        const savedViewMode = getJSON<ViewMode>(VIEW_MODE_KEY);
        if (savedViewMode === 'table' || savedViewMode === 'post') setViewMode(savedViewMode);

        const savedWorkspaceMode = getJSON<JournalWorkspaceMode>(JOURNAL_WORKSPACE_MODE_KEY);
        if (savedWorkspaceMode === 'journal' || savedWorkspaceMode === 'backtest') setJournalWorkspaceMode(savedWorkspaceMode);
    };

    useEffect(() => {
        setMounted(true);
        loadData();
    }, []);

    // Set CSS --vh for mobile viewport handling to prevent layout jumps
    useEffect(() => {
        const setVh = () => {
            if (typeof window === 'undefined') return;
            const vh = window.innerHeight * 0.01;
            document.documentElement.style.setProperty('--vh', `${vh}px`);
        };

        setVh();
        window.addEventListener('resize', setVh);
        window.addEventListener('orientationchange', setVh);
        return () => {
            window.removeEventListener('resize', setVh);
            window.removeEventListener('orientationchange', setVh);
        };
    }, []);

    useEffect(() => {
        if (mounted) {
            setJSON(TRADING_JOURNAL_KEY, trades);
        }
    }, [trades, mounted]);

    useEffect(() => {
        if (mounted) {
            setJSON(APP_THEME_KEY, currentTheme);
        }
    }, [currentTheme, mounted]);

    useEffect(() => {
        if (mounted) {
            setJSON(VIEW_MODE_KEY, viewMode);
        }
    }, [viewMode, mounted]);

    useEffect(() => {
        if (mounted) {
            setJSON(JOURNAL_WORKSPACE_MODE_KEY, journalWorkspaceMode);
        }
    }, [journalWorkspaceMode, mounted]);


    useEffect(() => {
        const loadImages = async () => {
            const urls: Record<string, string> = {};
            for (const trade of trades) {
                // support legacy single imageId
                if (trade.imageId) {
                    try {
                        const url = await getImageUrlFromDB(trade.imageId);
                        if (url) urls[trade.imageId] = url;
                    } catch (error) {
                        console.error('Error loading image from DB:', error);
                    }
                }

                // support multiple images
                if ((trade as any).images && Array.isArray((trade as any).images)) {
                    for (const id of (trade as any).images) {
                        try {
                            const url = await getImageUrlFromDB(id);
                            if (url) urls[id] = url;
                        } catch (error) {
                            console.error('Error loading image from DB:', error);
                        }
                    }
                }
            }
            setImageUrls(urls);
        };

        if (trades.length > 0) loadImages();
    }, [trades]);

    useEffect(() => {
        return () => {
            Object.values(imageUrls).forEach(url => revokeObjectURL(url));
        };
    }, [imageUrls]);

    useEffect(() => {
        const loadVoiceNotes = async () => {
            const urls: Record<string, string> = {};
            for (const trade of trades) {
                if (trade.voiceNoteId) {
                    try {
                        const blob = await getVoiceNoteFromDB(trade.voiceNoteId);
                        if (blob) {
                            const url = createObjectURL(blob);
                            urls[trade.voiceNoteId] = url;
                        }
                    } catch (error) {
                        console.error('Error loading voice note from DB:', error);
                    }
                }
            }
            setVoiceUrls(urls);
        };

        if (trades.length > 0) loadVoiceNotes();
    }, [trades]);

    useEffect(() => {
        return () => {
            Object.values(voiceUrls).forEach(url => revokeObjectURL(url));
        };
    }, [voiceUrls]);

    const openDialog = () => {
        setFormData({ status: 'none', image: '', notes: '' });
        setSelectedFiles(null);
        setEditingTradeId(null);
        setVoiceBlob(null);
        setShowDialog(true);
    };

    const openEditDialog = async (tradeId: string) => {
        const trade = trades.find(t => t.id === tradeId);
        if (!trade) return;

        // preview first image if present
        const existingImageUrl = (trade as any).images && (trade as any).images.length > 0
            ? (imageUrls[(trade as any).images[0]] || '')
            : (trade.imageId ? (imageUrls[trade.imageId] || '') : '');
        setFormData({
            status: trade.status,
            image: existingImageUrl,
            notes: trade.notes,
        });
        setSelectedFiles(null);
        setEditingTradeId(tradeId);

        if (trade.voiceNoteId) {
            try {
                const blob = await getVoiceNoteFromDB(trade.voiceNoteId);
                setVoiceBlob(blob);
            } catch (err) {
                console.error('Error loading voice note:', err);
                setVoiceBlob(null);
            }
        } else {
            setVoiceBlob(null);
        }

        setShowDialog(true);
    };

    const closeDialog = () => {
        setShowDialog(false);
        setEditingTradeId(null);
        setVoiceBlob(null);
        revokeObjectURL(formData.image);
    };

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files ? Array.from(event.target.files) : [];
        if (files.length > 0) {
            setSelectedFiles(files);
            const objectURL = createObjectURL(files[0]);
            handleInputChange('image', objectURL);
        }
    };

    const handleFilesReceived = React.useCallback((files: File[]) => {
        if (files.length === 0) return;
        
        const objectURL = createObjectURL(files[0]);
        
        if (showDialog) {
            setSelectedFiles(files);
            setFormData(prev => ({ ...prev, image: objectURL }));
        } else {
            setFormData({ status: 'none', image: objectURL, notes: '' });
            setSelectedFiles(files);
            setEditingTradeId(null);
            setShowDialog(true);
        }
    }, [showDialog, setSelectedFiles, setFormData, setEditingTradeId, setShowDialog]);

    useEffect(() => {
        const handleDragEnter = (e: DragEvent) => {
            e.preventDefault();
            e.stopPropagation();
            dragCounter.current++;
            if (e.dataTransfer && e.dataTransfer.items && e.dataTransfer.items.length > 0) {
                const hasFiles = Array.from(e.dataTransfer.items).some(item => item.kind === 'file');
                if (hasFiles) {
                    setIsDragging(true);
                }
            }
        };

        const handleDragOver = (e: DragEvent) => {
            e.preventDefault();
            e.stopPropagation();
        };

        const handleDragLeave = (e: DragEvent) => {
            e.preventDefault();
            e.stopPropagation();
            dragCounter.current--;
            if (dragCounter.current === 0) {
                setIsDragging(false);
            }
        };

        const handleDrop = (e: DragEvent) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDragging(false);
            dragCounter.current = 0;

            if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                const files = Array.from(e.dataTransfer.files);
                const imageFiles = files.filter(file => file.type.startsWith('image/'));
                if (imageFiles.length > 0) {
                    handleFilesReceived(imageFiles);
                }
            }
        };

        const handlePaste = (e: ClipboardEvent) => {
            if (e.clipboardData && e.clipboardData.files && e.clipboardData.files.length > 0) {
                const files = Array.from(e.clipboardData.files);
                const imageFiles = files.filter(file => file.type.startsWith('image/'));
                if (imageFiles.length > 0) {
                    e.preventDefault();
                    handleFilesReceived(imageFiles);
                }
            }
        };

        window.addEventListener('dragenter', handleDragEnter);
        window.addEventListener('dragover', handleDragOver);
        window.addEventListener('dragleave', handleDragLeave);
        window.addEventListener('drop', handleDrop);
        window.addEventListener('paste', handlePaste);

        return () => {
            window.removeEventListener('dragenter', handleDragEnter);
            window.removeEventListener('dragover', handleDragOver);
            window.removeEventListener('dragleave', handleDragLeave);
            window.removeEventListener('drop', handleDrop);
            window.removeEventListener('paste', handlePaste);
        };
    }, [handleFilesReceived]);

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
            if (editingTradeId) {
            const tradeToEdit = trades.find(trade => trade.id === editingTradeId);
            if (!tradeToEdit) {
                closeDialog();
                return;
            }
            // editing existing trade
            const nextImageIds: string[] = [];

            // If user selected new files, replace existing images for the trade
            if (selectedFiles && selectedFiles.length > 0) {
                // delete old images if present
                if ((tradeToEdit as any).images && Array.isArray((tradeToEdit as any).images)) {
                    for (const oldId of (tradeToEdit as any).images) {
                        try {
                            await deleteImageFromDB(oldId);
                            if (imageUrls[oldId]) {
                                revokeObjectURL(imageUrls[oldId]);
                            }
                        } catch (err) {
                            console.error('Error deleting old image from DB:', err);
                        }
                    }
                } else if (tradeToEdit.imageId) {
                    try {
                        await deleteImageFromDB(tradeToEdit.imageId);
                        if (imageUrls[tradeToEdit.imageId]) revokeObjectURL(imageUrls[tradeToEdit.imageId]);
                    } catch (err) {
                        console.error('Error deleting old image from DB:', err);
                    }
                }

                for (let i = 0; i < selectedFiles.length; i++) {
                    const file = selectedFiles[i];
                    const id = `img_${editingTradeId}_${i}`;
                    try {
                        await saveImageToDB(id, file);
                        const url = createObjectURL(file);
                        setImageUrls(prev => ({ ...prev, [id]: url }));
                        nextImageIds.push(id);
                    } catch (err) {
                        console.error('Error saving updated image to DB:', err);
                        alert('Error updating images. Please try again.');
                        return;
                    }
                }
            }

            // If image was cleared in dialog and no new file is selected, remove old images
            if (!formData.image && (!selectedFiles || selectedFiles.length === 0)) {
                if ((tradeToEdit as any).images && Array.isArray((tradeToEdit as any).images)) {
                    for (const oldId of (tradeToEdit as any).images) {
                        try {
                            await deleteImageFromDB(oldId);
                        } catch (error) {
                            console.error('Error deleting old image from DB:', error);
                        }
                        setImageUrls(prev => {
                            const copy = { ...prev };
                            const oldUrl = copy[oldId];
                            if (oldUrl) revokeObjectURL(oldUrl);
                            delete copy[oldId];
                            return copy;
                        });
                    }
                } else if (tradeToEdit.imageId) {
                    try {
                        await deleteImageFromDB(tradeToEdit.imageId);
                    } catch (error) {
                        console.error('Error deleting old image from DB:', error);
                    }
                    setImageUrls(prev => {
                        const copy = { ...prev };
                        const oldUrl = copy[tradeToEdit.imageId!];
                        if (oldUrl) revokeObjectURL(oldUrl);
                        delete copy[tradeToEdit.imageId!];
                        return copy;
                    });
                }
            }

            let finalVoiceNoteId = tradeToEdit.voiceNoteId || null;
            if (voiceBlob) {
                if (!finalVoiceNoteId) {
                    finalVoiceNoteId = `voice_${editingTradeId}`;
                }
                try {
                    await saveVoiceNoteToDB(finalVoiceNoteId, voiceBlob);
                } catch (err) {
                    console.error('Error saving voice note to DB:', err);
                }
            } else if (tradeToEdit.voiceNoteId) {
                try {
                    await deleteVoiceNoteFromDB(tradeToEdit.voiceNoteId);
                } catch (err) {
                    console.error('Error deleting voice note from DB:', err);
                }
                finalVoiceNoteId = null;
            }

            setTrades(prev => prev.map(trade =>
                trade.id === editingTradeId
                    ? {
                        ...trade,
                        status: formData.status,
                        notes: formData.notes,
                        imageId: nextImageIds.length > 0 ? nextImageIds[0] : null,
                        images: nextImageIds.length > 0 ? nextImageIds : (trade as any).images || (trade.imageId ? [trade.imageId] : []),
                        voiceNoteId: finalVoiceNoteId,
                      }
                    : trade,
            ));

                    void saveTradeUserAgent(editingTradeId);

            closeDialog();
            return;
        }

        const today = new Date().toISOString().split('T')[0];

        if (formData.status !== 'none') {
            const todayTrades = trades.filter(trade => trade.date === today && trade.status !== 'none');
            if (todayTrades.length >= 8) {
                alert('Daily limit of 8 trades reached!');
                return;
            }
        }

        if (formData.status === 'none' && !selectedFiles && !formData.image && !formData.notes.trim()) {
            alert('Please add an image or notes for "No Trade" entries.');
            return;
        }

        const tradeId = Math.random().toString(36).substring(2, 11);
        let imageId: string | null = null;
        let images: string[] | undefined = undefined;

        if (selectedFiles && selectedFiles.length > 0) {
            images = [];
            for (let i = 0; i < selectedFiles.length; i++) {
                const file = selectedFiles[i];
                const id = `img_${tradeId}_${i}`;
                try {
                    await saveImageToDB(id, file);
                    images.push(id);
                } catch (error) {
                    console.error('Error saving image to DB:', error);
                    alert('Error saving images. Please try again.');
                    return;
                }
            }
            imageId = images[0] || null;
        }

        let voiceNoteId: string | null = null;
        if (voiceBlob) {
            voiceNoteId = `voice_${tradeId}`;
            try {
                await saveVoiceNoteToDB(voiceNoteId, voiceBlob);
            } catch (error) {
                console.error('Error saving voice note to DB:', error);
            }
        }

        const newTrade: Trade = {
            id: tradeId,
            date: today,
            status: formData.status as 'win' | 'loss' | 'none',
            imageId: imageId,
            images: images,
            notes: formData.notes,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            createdAt: Date.now(),
            voiceNoteId: voiceNoteId
        };

        setTrades(prevTrades => [...prevTrades, newTrade]);

        void saveTradeUserAgent(tradeId);

        if (selectedFiles && images && images.length > 0) {
            for (let i = 0; i < selectedFiles.length; i++) {
                const file = selectedFiles[i];
                const id = images[i];
                const url = createObjectURL(file);
                setImageUrls(prev => ({ ...prev, [id]: url }));
            }
        }

        closeDialog();
    };

    const deleteTrade = async (tradeId: string) => {
        const tradeToDelete = trades.find(trade => trade.id === tradeId);

        if (tradeToDelete) {
            // delete legacy single image
            if (tradeToDelete.imageId) {
                try {
                    await deleteImageFromDB(tradeToDelete.imageId);
                    if (imageUrls[tradeToDelete.imageId]) revokeObjectURL(imageUrls[tradeToDelete.imageId]);
                    setImageUrls(prev => {
                        const newUrls = { ...prev };
                        delete newUrls[tradeToDelete.imageId!];
                        return newUrls;
                    });
                } catch (error) {
                    console.error('Error deleting image from DB:', error);
                }
            }

            // delete multiple images
            if ((tradeToDelete as any).images && Array.isArray((tradeToDelete as any).images)) {
                for (const id of (tradeToDelete as any).images) {
                    try {
                        await deleteImageFromDB(id);
                        if (imageUrls[id]) revokeObjectURL(imageUrls[id]);
                        setImageUrls(prev => {
                            const newUrls = { ...prev };
                            delete newUrls[id];
                            return newUrls;
                        });
                    } catch (error) {
                        console.error('Error deleting image from DB:', error);
                    }
                }
            }

            if (tradeToDelete.voiceNoteId) {
                try {
                    await deleteVoiceNoteFromDB(tradeToDelete.voiceNoteId);
                } catch (error) {
                    console.error('Error deleting voice note from DB:', error);
                }
            }
        }

        setTrades(prevTrades => prevTrades.filter(trade => trade.id !== tradeId));
    };

    const reloadImage = async (tradeId: string) => {
        const trade = trades.find(t => t.id === tradeId);
        if (!trade) {
            console.warn('No trade found for', tradeId);
            return;
        }

        try {
            // If trade has multiple images, reload them all
            if ((trade as any).images && Array.isArray((trade as any).images)) {
                for (const id of (trade as any).images) {
                    const url = await getImageUrlFromDB(id);
                    if (url) setImageUrls(prev => ({ ...prev, [id]: url }));
                }
                return;
            }

            if (!trade.imageId) {
                console.warn('No imageId to reload for trade', tradeId);
                return;
            }

            const url = await getImageUrlFromDB(trade.imageId);
            if (url) {
                setImageUrls(prev => ({ ...prev, [trade.imageId!]: url }));
            } else {
                console.warn('Image not found in DB for', trade.imageId);
                alert('Image not found in storage. You can remove the image from this entry.');
            }
        } catch (err) {
            console.error('Error reloading image from DB:', err);
            alert('Failed to reload image. See console for details.');
        }
    };

    const removeImageFromTrade = async (tradeId: string) => {
        const trade = trades.find(t => t.id === tradeId);
        if (!trade) return;

        const confirmRemove = window.confirm('Remove the image(s) from this journal entry? This will delete them from local storage.');
        if (!confirmRemove) return;

        // delete multiple images
        if ((trade as any).images && Array.isArray((trade as any).images)) {
            for (const id of (trade as any).images) {
                try {
                    await deleteImageFromDB(id);
                } catch (err) {
                    console.error('Error deleting image from DB:', err);
                }
                setImageUrls(prev => {
                    const copy = { ...prev };
                    if (copy[id]) {
                        revokeObjectURL(copy[id]);
                        delete copy[id];
                    }
                    return copy;
                });
            }

            setTrades(prev => prev.map(t => t.id === tradeId ? { ...t, images: [] as string[], imageId: null } : t));
            return;
        }

        if (!trade.imageId) return;

        try {
            await deleteImageFromDB(trade.imageId);
        } catch (err) {
            console.error('Error deleting image from DB:', err);
        }

        setImageUrls(prev => {
            const copy = { ...prev };
            if (copy[trade.imageId!]) {
                revokeObjectURL(copy[trade.imageId!]);
                delete copy[trade.imageId!];
            }
            return copy;
        });

        setTrades(prev => prev.map(t => t.id === tradeId ? { ...t, imageId: null } : t));
    };

    const getRecentDates = () => {
        const dates = [];
        for (let i = 0; i < 7; i++) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            dates.push(date.toISOString().split('T')[0]);
        }
        return dates;
    };


    const getJournalTradesForDate = (date: string) => {
        return trades
            .filter(trade => trade.date === date)
            .filter(trade => (trade as any).images && Array.isArray((trade as any).images) && (trade as any).images.length > 0 || trade.imageId || trade.notes)
            .sort((a, b) => b.createdAt - a.createdAt);
    };

    const formatDateHeader = (date: string) => {
        const today = new Date().toISOString().split('T')[0];
        if (date === today) return 'Today';
        return new Date(date).toLocaleDateString('en-US', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
        });
    };

    const recentDates = getRecentDates();
    const journalTradesByDate = recentDates.map(date => ({
        date,
        trades: getJournalTradesForDate(date)
    })).filter(day => day.trades.length > 0);


    // Build a flat ordered list of trades that have images (most-recent order)
    const imageEntries: { id: string; imageId: string; url: string; notes: string; date: string; timestamp: string }[] = journalTradesByDate
        .flatMap(day => day.trades)
        .flatMap(t => {
            const entries: { id: string; imageId: string; url: string; notes: string; date: string; timestamp: string }[] = [];
            const tradeImages = (t as any).images && Array.isArray((t as any).images) ? (t as any).images : [];
            if (tradeImages.length > 0) {
                for (const imgId of tradeImages) {
                    if (imageUrls[imgId]) {
                        entries.push({ id: t.id, imageId: imgId, url: imageUrls[imgId], notes: t.notes || '', date: t.date, timestamp: t.timestamp });
                    }
                }
            }
            if (t.imageId && imageUrls[t.imageId] && !tradeImages.includes(t.imageId)) {
                entries.push({ id: t.id, imageId: t.imageId, url: imageUrls[t.imageId], notes: t.notes || '', date: t.date, timestamp: t.timestamp });
            }
            return entries;
        });

    const currentFullScreenTrade = fullScreenIndex != null ? imageEntries[fullScreenIndex] : null;

    const openFullScreenById = (tradeId: string, imageIndex?: number) => {
        // Find all entries for this trade and choose the requested imageIndex if provided
        const pairs = imageEntries.map((e, i) => ({ e, i })).filter(p => p.e.id === tradeId);
        if (pairs.length === 0) return;

        let targetIdx: number | undefined;
        if (typeof imageIndex === 'number' && imageIndex >= 0 && imageIndex < pairs.length) {
            targetIdx = pairs[imageIndex].i;
        } else {
            targetIdx = pairs[0].i;
        }

        if (typeof targetIdx === 'number') {
            setFullScreenIndex(targetIdx);
            setFullScreenImage(imageEntries[targetIdx].url);
            setNotesExpanded(true);
        }
    };

    const showPrevImage = () => {
        if (fullScreenIndex == null || imageEntries.length === 0) return;
        const prev = (fullScreenIndex - 1 + imageEntries.length) % imageEntries.length;
        setFullScreenIndex(prev);
        setFullScreenImage(imageEntries[prev].url);
    };

    const showNextImage = () => {
        if (fullScreenIndex == null || imageEntries.length === 0) return;
        const next = (fullScreenIndex + 1) % imageEntries.length;
        setFullScreenIndex(next);
        setFullScreenImage(imageEntries[next].url);
    };

    // Touch/swipe handling
    const touchStartX = useRef<number | null>(null);
    const touchDelta = useRef(0);

    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
        touchDelta.current = 0;
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (touchStartX.current == null) return;
        touchDelta.current = e.touches[0].clientX - touchStartX.current;
    };

    const handleTouchEnd = () => {
        if (touchDelta.current > 50) {
            showPrevImage();
        } else if (touchDelta.current < -50) {
            showNextImage();
        }
        touchStartX.current = null;
        touchDelta.current = 0;
    };

    // Keyboard navigation while viewer open
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (!fullScreenImage) return;
            if (e.key === 'ArrowLeft') showPrevImage();
            if (e.key === 'ArrowRight') showNextImage();
            if (e.key === 'Escape') { setFullScreenImage(null); setFullScreenIndex(null); setNotesExpanded(true); }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [fullScreenImage, fullScreenIndex, imageEntries.length]);

    if (!mounted) return null; // Prevent hydration errors

    return (
        <AppContainer $currentTheme={currentTheme}>
            <Container>
                <Header
                    viewMode={viewMode}
                    setViewMode={setViewMode}
                    journalWorkspaceMode={journalWorkspaceMode}
                    setJournalWorkspaceMode={setJournalWorkspaceMode}
                    openDialog={openDialog}
                    onOpenSettings={() => setShowSettings(true)}
                />

                {viewMode === 'table' ? (
                    <DashboardView />
                ) : viewMode === 'post' ? (
                    <JournalView
                        workspaceMode={journalWorkspaceMode}
                        journalTradesByDate={journalTradesByDate}
                        imageUrls={imageUrls}
                        voiceUrls={voiceUrls}
                        deleteTrade={deleteTrade}
                        onEditTrade={openEditDialog}
                        handleImageClick={openFullScreenById}
                        handleReloadImage={reloadImage}
                        handleRemoveImage={removeImageFromTrade}
                        formatDateHeader={formatDateHeader}
                    />
                ) : null}
 
                {showDialog && (
                    <TradeDialog
                        formData={formData}
                        selectedFiles={selectedFiles}
                        handleInputChange={handleInputChange}
                        handleImageUpload={handleImageUpload}
                        handleFormSubmit={handleFormSubmit}
                        closeDialog={closeDialog}
                        setSelectedFiles={setSelectedFiles}
                        isEditing={Boolean(editingTradeId)}
                        onVoiceNoteChange={setVoiceBlob}
                        initialVoiceBlob={voiceBlob}
                    />
                )}

                {showSettings && (
                    <SettingsDialog
                        onClose={() => setShowSettings(false)}
                        onDataRestored={loadData}
                        currentTheme={currentTheme}
                        onThemeChange={setCurrentTheme}
                    />
                )}


                {fullScreenImage && (
                    <FullScreenOverlay
                        onClick={() => { setFullScreenImage(null); setFullScreenIndex(null); }}
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                    >
                        <button
                            aria-label="Previous image"
                            onClick={(e) => { e.stopPropagation(); showPrevImage(); }}
                            style={{
                                position: 'absolute',
                                left: 12,
                                top: '50%',
                                transform: 'translateY(-50%)',
                                zIndex: 3002,
                                background: 'rgba(0,0,0,0.35)',
                                border: '1px solid rgba(255,255,255,0.06)',
                                color: 'white',
                                width: 48,
                                height: 48,
                                borderRadius: 999,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer'
                            }}
                        >
                            <ChevronLeft size={20} />
                        </button>

                        <div
                            style={{
                                position: 'relative',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                maxWidth: '100%',
                                maxHeight: '100%',
                            }}
                        >
                            <FullScreenImage
                                src={fullScreenImage}
                                alt="Full screen trade chart"
                                onClick={e => e.stopPropagation()}
                            />
                        </div>

                        {currentFullScreenTrade?.notes && (
                            <div
                                onClick={e => e.stopPropagation()}
                                style={{
                                    position: 'absolute',
                                    left: '50%',
                                    bottom: 18,
                                    transform: 'translateX(-50%)',
                                    width: 'min(900px, calc(100vw - 24px))',
                                    maxHeight: notesExpanded ? '45vh' : '56px',
                                    overflowY: notesExpanded ? 'auto' : 'hidden',
                                    padding: notesExpanded ? '14px 16px' : '12px 16px',
                                    borderRadius: 16,
                                    background: 'rgba(0,0,0,0.55)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    backdropFilter: 'blur(12px)',
                                    color: 'rgba(255,255,255,0.92)',
                                    boxShadow: '0 16px 40px rgba(0,0,0,0.35)',
                                    zIndex: 1,
                                    transition: 'max-height 0.2s ease, padding 0.2s ease',
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: notesExpanded ? 10 : 0, color: 'rgba(255,255,255,0.7)', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', alignItems: 'center' }}>
                                    <span>Trade Notes</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <span>{currentFullScreenTrade.timestamp}</span>
                                        <button
                                            type="button"
                                            aria-label={notesExpanded ? 'Minimize notes' : 'Maximize notes'}
                                            onClick={() => setNotesExpanded(prev => !prev)}
                                            style={{
                                                width: 28,
                                                height: 28,
                                                borderRadius: 999,
                                                border: '1px solid rgba(255,255,255,0.12)',
                                                background: 'rgba(255,255,255,0.06)',
                                                color: 'white',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                cursor: 'pointer',
                                                flexShrink: 0,
                                            }}
                                        >
                                            {notesExpanded ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
                                        </button>
                                    </div>
                                </div>
                                {notesExpanded && (
                                    <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6, fontSize: 14, overflowWrap: 'anywhere', wordBreak: 'break-word' }}>
                                        {currentFullScreenTrade.notes}
                                    </div>
                                )}
                            </div>
                        )}

                        <button
                            aria-label="Next image"
                            onClick={(e) => { e.stopPropagation(); showNextImage(); }}
                            style={{
                                position: 'absolute',
                                right: 12,
                                top: '50%',
                                transform: 'translateY(-50%)',
                                zIndex: 3002,
                                background: 'rgba(0,0,0,0.35)',
                                border: '1px solid rgba(255,255,255,0.06)',
                                color: 'white',
                                width: 48,
                                height: 48,
                                borderRadius: 999,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer'
                            }}
                        >
                            <ChevronRight size={20} />
                        </button>

                        <CloseButton onClick={() => { setFullScreenImage(null); setFullScreenIndex(null); setNotesExpanded(true); }}>
                            <X size={24} />
                        </CloseButton>
                    </FullScreenOverlay>
                )}
            </Container>
            <Footer />
            
            <DragOverlay $active={isDragging}>
                <DragOverlayContent>
                    <Upload size={48} style={{ color: 'rgba(255, 255, 255, 0.7)' }} />
                    <DragOverlayTitle>Drop Screenshot Here</DragOverlayTitle>
                    <DragOverlayDescription>
                        Release to automatically add this chart screenshot to your journal entry
                    </DragOverlayDescription>
                </DragOverlayContent>
            </DragOverlay>
        </AppContainer>
    );
}
