'use client';

import React, { useState, useEffect, useRef } from 'react';
import Header, { ViewMode } from '../components/Header/Header';
import DashboardView from '../components/Views/DashboardView';
import JournalView from '../components/Views/JournalView';
import CalendarPnLView from '../components/Views/CalendarPnLView';
import TradeDialog from '../components/TradeDialog/TradeDialog';
import SettingsDialog from '../components/SettingsDialog/SettingsDialog';
import Footer from '../components/Footer/Footer';
import { Trade, PnLData } from '../types';
import { saveImageToDB, getImageFromDB, deleteImageFromDB } from '../lib/db';
import { X } from 'lucide-react';
import {
    AppContainer,
    Container,
    FullScreenOverlay,
    FullScreenImage,
    CloseButton
} from './page.styles';

export default function Home() {
    const [trades, setTrades] = useState<Trade[]>([]);
    const [pnlData, setPnlData] = useState<PnLData>({});
    const [viewMode, setViewMode] = useState<ViewMode>('table');
    const [showDialog, setShowDialog] = useState(false);
    const [fullScreenImage, setFullScreenImage] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [imageUrls, setImageUrls] = useState<Record<string, string>>({});
    const [showSettings, setShowSettings] = useState(false);

    const [formData, setFormData] = useState<{ status: 'win' | 'loss' | 'none'; image: string; notes: string }>({
        status: 'none',
        image: '',
        notes: ''
    });

    // Hydration handling for localStorage
    const [mounted, setMounted] = useState(false);

    const loadData = () => {
        const savedTrades = localStorage.getItem('tradingJournal');
        const savedPnL = localStorage.getItem('tradingPnL');
        if (savedTrades) setTrades(JSON.parse(savedTrades));
        else setTrades([]);

        if (savedPnL) {
            const parsedPnL = JSON.parse(savedPnL);
            // Handle migration from old format (number) to new format (object)
            const migratedPnL: PnLData = {};
            Object.keys(parsedPnL).forEach(date => {
                if (typeof parsedPnL[date] === 'number') {
                    migratedPnL[date] = {
                        pnl: parsedPnL[date]
                    };
                } else {
                    migratedPnL[date] = {
                        pnl: parsedPnL[date].pnl
                    };
                }
            });
            setPnlData(migratedPnL);
        } else {
            setPnlData({});
        }
    };

    useEffect(() => {
        setMounted(true);
        loadData();
    }, []);

    useEffect(() => {
        if (mounted) {
            localStorage.setItem('tradingJournal', JSON.stringify(trades));
        }
    }, [trades, mounted]);

    useEffect(() => {
        if (mounted) {
            localStorage.setItem('tradingPnL', JSON.stringify(pnlData));
        }
    }, [pnlData, mounted]);

    useEffect(() => {
        const loadImages = async () => {
            const urls: Record<string, string> = {};
            for (const trade of trades) {
                if (trade.imageId) {
                    try {
                        const file = await getImageFromDB(trade.imageId);
                        if (file) {
                            const url = URL.createObjectURL(file);
                            urls[trade.imageId] = url;
                        }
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
            Object.values(imageUrls).forEach(url => {
                if (url.startsWith('blob:')) {
                    URL.revokeObjectURL(url);
                }
            });
        };
    }, [imageUrls]);

    const openDialog = () => {
        setFormData({ status: 'none', image: '', notes: '' });
        setSelectedFile(null);
        setShowDialog(true);
    };

    const closeDialog = () => {
        setShowDialog(false);
        if (formData.image && formData.image.startsWith('blob:')) {
            URL.revokeObjectURL(formData.image);
        }
    };

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            const objectURL = URL.createObjectURL(file);
            handleInputChange('image', objectURL);
        }
    };

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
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
            const url = URL.createObjectURL(selectedFile);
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
                    URL.revokeObjectURL(imageUrls[tradeToDelete.imageId]);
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

    const getRecentDates = () => {
        const dates = [];
        for (let i = 0; i < 7; i++) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            dates.push(date.toISOString().split('T')[0]);
        }
        return dates;
    };

    const getTradesForDate = (date: string) => {
        return trades
            .filter(trade => trade.date === date && trade.status !== 'none')
            .sort((a, b) => b.createdAt - a.createdAt);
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

    if (!mounted) return null; // Prevent hydration errors

    return (
        <AppContainer>
            <Container>
                <Header
                    viewMode={viewMode}
                    setViewMode={setViewMode}
                    openDialog={openDialog}
                    onOpenSettings={() => setShowSettings(true)}
                />

                {viewMode === 'table' ? (
                    <DashboardView
                        recentDates={recentDates}
                        getTradesForDate={getTradesForDate}
                        deleteTrade={deleteTrade}
                    />
                ) : viewMode === 'post' ? (
                    <JournalView
                        journalTradesByDate={journalTradesByDate}
                        imageUrls={imageUrls}
                        deleteTrade={deleteTrade}
                        handleImageClick={setFullScreenImage}
                        formatDateHeader={formatDateHeader}
                    />
                ) : (
                    <CalendarPnLView
                        pnlData={pnlData}
                        setPnlData={setPnlData}
                    />
                )}

                {showDialog && (
                    <TradeDialog
                        formData={formData}
                        handleInputChange={handleInputChange}
                        handleImageUpload={handleImageUpload}
                        handleFormSubmit={handleFormSubmit}
                        closeDialog={closeDialog}
                        setSelectedFile={setSelectedFile}
                    />
                )}

                {showSettings && (
                    <SettingsDialog
                        onClose={() => setShowSettings(false)}
                        onDataRestored={loadData}
                    />
                )}


                {fullScreenImage && (
                    <FullScreenOverlay onClick={() => setFullScreenImage(null)}>
                        <FullScreenImage
                            src={fullScreenImage}
                            alt="Full screen trade chart"
                            onClick={e => e.stopPropagation()}
                        />
                        <CloseButton onClick={() => setFullScreenImage(null)}>
                            <X size={24} />
                        </CloseButton>
                    </FullScreenOverlay>
                )}
            </Container>
            <Footer />
        </AppContainer>
    );
}
