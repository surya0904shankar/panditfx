'use client';

import React, { useState, useEffect, useRef } from 'react';
import Header, { ViewMode } from '../components/Header/Header';
import DashboardView from '../components/Views/DashboardView';
import JournalView from '../components/Views/JournalView';
import TradeDialog from '../components/TradeDialog/TradeDialog';
import SettingsDialog from '../components/SettingsDialog/SettingsDialog';
import Footer from '../components/Footer/Footer';
import { Trade } from '../types';
import { saveImageToDB, deleteImageFromDB } from '../lib/db';
import { X, ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
    AppContainer,
    Container,
    FullScreenOverlay,
    FullScreenImage,
    CloseButton
} from './page.styles';
import { getJSON, setJSON, TRADING_JOURNAL_KEY, APP_THEME_KEY } from '../lib/utils/storage';
import { createObjectURL, revokeObjectURL, getImageUrlFromDB } from '../lib/utils/imageUtils';

export default function Home() {
    const [trades, setTrades] = useState<Trade[]>([]);
    const [viewMode, setViewMode] = useState<ViewMode>('table');
    const [showDialog, setShowDialog] = useState(false);
    const [editingTradeId, setEditingTradeId] = useState<string | null>(null);
    const [fullScreenImage, setFullScreenImage] = useState<string | null>(null);
    const [fullScreenIndex, setFullScreenIndex] = useState<number | null>(null);
    const [notesExpanded, setNotesExpanded] = useState(true);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [imageUrls, setImageUrls] = useState<Record<string, string>>({});
    const [showSettings, setShowSettings] = useState(false);
    const [currentTheme, setCurrentTheme] = useState('aurora');

    const [formData, setFormData] = useState<{ status: 'win' | 'loss' | 'none'; image: string; notes: string }>({
        status: 'none',
        image: '',
        notes: ''
    });

    // Hydration handling for localStorage
    const [mounted, setMounted] = useState(false);

    const loadData = () => {
        const savedTrades = getJSON<any[]>(TRADING_JOURNAL_KEY);
        if (savedTrades) setTrades(savedTrades);
        else setTrades([]);

        const savedTheme = getJSON<string>(APP_THEME_KEY);
        if (savedTheme) setCurrentTheme(savedTheme);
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
        const loadImages = async () => {
            const urls: Record<string, string> = {};
            for (const trade of trades) {
                if (trade.imageId) {
                    try {
                        const url = await getImageUrlFromDB(trade.imageId);
                        if (url) urls[trade.imageId] = url;
                    } catch (error) {
                        console.error('Error loading image from DB:', error);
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

    const openDialog = () => {
        setFormData({ status: 'none', image: '', notes: '' });
        setSelectedFile(null);
        setEditingTradeId(null);
        setShowDialog(true);
    };

    const openEditDialog = (tradeId: string) => {
        const trade = trades.find(t => t.id === tradeId);
        if (!trade) return;

        const existingImageUrl = trade.imageId ? (imageUrls[trade.imageId] || '') : '';
        setFormData({
            status: trade.status,
            image: existingImageUrl,
            notes: trade.notes,
        });
        setSelectedFile(null);
        setEditingTradeId(tradeId);
        setShowDialog(true);
    };

    const closeDialog = () => {
        setShowDialog(false);
        setEditingTradeId(null);
        revokeObjectURL(formData.image);
    };

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            const objectURL = createObjectURL(file);
            handleInputChange('image', objectURL);
        }
    };

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (editingTradeId) {
            const tradeToEdit = trades.find(trade => trade.id === editingTradeId);
            if (!tradeToEdit) {
                closeDialog();
                return;
            }

            let nextImageId = tradeToEdit.imageId;

            // If user selected a new file, replace existing file in DB (or create a new image id)
            if (selectedFile) {
                if (!nextImageId) nextImageId = `img_${editingTradeId}`;
                try {
                    await saveImageToDB(nextImageId, selectedFile);
                    const newUrl = createObjectURL(selectedFile);
                    setImageUrls(prev => {
                        const previousUrl = prev[nextImageId!];
                        if (previousUrl) revokeObjectURL(previousUrl);
                        return { ...prev, [nextImageId!]: newUrl };
                    });
                } catch (error) {
                    console.error('Error updating image in DB:', error);
                    alert('Error updating image. Please try again.');
                    return;
                }
            }

            // If image was cleared in dialog and no new file is selected, remove old image
            if (!formData.image && !selectedFile && tradeToEdit.imageId) {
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
                nextImageId = null;
            }

            setTrades(prev => prev.map(trade =>
                trade.id === editingTradeId
                    ? {
                        ...trade,
                        status: formData.status,
                        notes: formData.notes,
                        imageId: nextImageId,
                      }
                    : trade,
            ));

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

        if (formData.status === 'none' && !selectedFile && !formData.notes.trim()) {
            alert('Please add an image or notes for "No Trade" entries.');
            return;
        }

        const tradeId = Math.random().toString(36).substring(2, 11);
        let imageId: string | null = null;

        if (selectedFile) {
            imageId = `img_${tradeId}`;
            try {
                await saveImageToDB(imageId, selectedFile);
            } catch (error) {
                console.error('Error saving image to DB:', error);
                alert('Error saving image. Please try again.');
                return;
            }
        }

        const newTrade: Trade = {
            id: tradeId,
            date: today,
            status: formData.status as 'win' | 'loss' | 'none',
            imageId: imageId,
            notes: formData.notes,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            createdAt: Date.now()
        };

        setTrades(prevTrades => [...prevTrades, newTrade]);

        if (selectedFile) {
            const url = createObjectURL(selectedFile);
            setImageUrls(prev => ({ ...prev, [imageId!]: url }));
        }

        closeDialog();
    };

    const deleteTrade = async (tradeId: string) => {
        const tradeToDelete = trades.find(trade => trade.id === tradeId);

        if (tradeToDelete && tradeToDelete.imageId) {
            try {
                await deleteImageFromDB(tradeToDelete.imageId);
                if (imageUrls[tradeToDelete.imageId]) {
                    revokeObjectURL(imageUrls[tradeToDelete.imageId]);
                }
                setImageUrls(prev => {
                    const newUrls = { ...prev };
                    delete newUrls[tradeToDelete.imageId!];
                    return newUrls;
                });
            } catch (error) {
                console.error('Error deleting image from DB:', error);
            }
        }

        setTrades(prevTrades => prevTrades.filter(trade => trade.id !== tradeId));
    };

    const reloadImage = async (tradeId: string) => {
        const trade = trades.find(t => t.id === tradeId);
        if (!trade || !trade.imageId) {
            console.warn('No imageId to reload for trade', tradeId);
            return;
        }

        try {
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
        if (!trade || !trade.imageId) return;

        const confirmRemove = window.confirm('Remove the image from this journal entry? This will delete it from local storage.');
        if (!confirmRemove) return;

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
            .filter(trade => trade.imageId || trade.notes)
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
    const imageEntries: { id: string; url: string; notes: string; date: string; timestamp: string }[] = journalTradesByDate
        .flatMap(day => day.trades)
        .filter(t => t.imageId && imageUrls[t.imageId])
        .map(t => ({
            id: t.id,
            url: imageUrls[t.imageId!],
            notes: t.notes || '',
            date: t.date,
            timestamp: t.timestamp,
        }));

    const currentFullScreenTrade = fullScreenIndex != null ? imageEntries[fullScreenIndex] : null;

    const openFullScreenById = (tradeId: string) => {
        const idx = imageEntries.findIndex(e => e.id === tradeId);
        if (idx >= 0) {
            setFullScreenIndex(idx);
            setFullScreenImage(imageEntries[idx].url);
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
                    openDialog={openDialog}
                    onOpenSettings={() => setShowSettings(true)}
                />

                {viewMode === 'table' ? (
                    <DashboardView />
                ) : viewMode === 'post' ? (
                    <JournalView
                        journalTradesByDate={journalTradesByDate}
                        imageUrls={imageUrls}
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
                        handleInputChange={handleInputChange}
                        handleImageUpload={handleImageUpload}
                        handleFormSubmit={handleFormSubmit}
                        closeDialog={closeDialog}
                        setSelectedFile={setSelectedFile}
                        isEditing={Boolean(editingTradeId)}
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
                                    maxHeight: notesExpanded ? '30vh' : '56px',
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
                                    <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6, fontSize: 14 }}>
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
           
        </AppContainer>
    );
}
