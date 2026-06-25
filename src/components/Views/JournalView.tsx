import React, { useEffect, useState } from 'react';
import { Trade } from '@/types';
import { getJSON, setJSON, JOURNAL_LAYOUT_KEY } from '@/lib/utils/storage';
import { Trash2, FileText, Zap, Pencil, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';
import VoicePlayer from '../VoiceReflection/VoicePlayer';
import BacktestView from './BacktestView';
import { JournalWorkspaceMode } from '../Header/Header';
import {
    JournalPostsContainer,
    PostCard,
    PostHeader,
    StatusIndicator,
    PostContent,
    ImageSection,
    PostImage,
    NotesSection,
    NotesHeader,
    NotesContent,
    PostDeleteButton,
    PostEditButton,
    PostActions,
    JournalToolbar,
    ViewSwitch,
    ViewSwitchButton,
} from './View.styles';

interface JournalViewProps {
    workspaceMode: JournalWorkspaceMode;
    journalTradesByDate: { date: string; trades: Trade[] }[];
    imageUrls: Record<string, string>;
    voiceUrls: Record<string, string>;
    deleteTrade: (id: string) => void;
    onEditTrade: (id: string) => void;
    handleImageClick: (tradeId: string, imageIndex?: number) => void;
    handleReloadImage?: (tradeId: string) => void;
    handleRemoveImage?: (tradeId: string) => void;
    formatDateHeader: (date: string) => string;
}

const JournalView: React.FC<JournalViewProps> = ({
    workspaceMode,
    journalTradesByDate,
    imageUrls,
    voiceUrls,
    deleteTrade,
    onEditTrade,
    handleImageClick,
    handleReloadImage,
    handleRemoveImage,
    formatDateHeader
}) => {
    const [journalLayout, setJournalLayout] = useState<'list' | 'grid' | 'grid3'>(() => {
        if (typeof window === 'undefined') return 'list';
        const savedLayout = getJSON<'list' | 'grid' | 'grid3'>(JOURNAL_LAYOUT_KEY);
        return savedLayout === 'grid' || savedLayout === 'grid3' || savedLayout === 'list' ? savedLayout : 'list';
    });
    const [hoveredStack, setHoveredStack] = useState<string | null>(null);
    const [expandedNotes, setExpandedNotes] = useState<Record<string, boolean>>({});
    const [currentlyPlayingVoiceId, setCurrentlyPlayingVoiceId] = useState<string | null>(null);

    useEffect(() => {
        setJSON(JOURNAL_LAYOUT_KEY, journalLayout);
    }, [journalLayout]);

    const toggleNoteExpansion = (tradeId: string) => {
        setExpandedNotes(prev => ({
            ...prev,
            [tradeId]: !prev[tradeId],
        }));
    };

    

    return (
        <div style={{ width: '100%', maxWidth: workspaceMode === 'backtest' ? '1480px' : journalLayout === 'grid3' ? '1480px' : journalLayout === 'grid' ? '1120px' : '800px', margin: '0 auto' }}>
            {workspaceMode === 'journal' && journalTradesByDate.length > 0 && (
                <JournalToolbar>
                    <ViewSwitch>
                        <ViewSwitchButton
                            type="button"
                            $active={journalLayout === 'list'}
                            onClick={() => setJournalLayout('list')}
                        >
                            List
                        </ViewSwitchButton>
                        <ViewSwitchButton
                            type="button"
                            $active={journalLayout === 'grid'}
                            onClick={() => setJournalLayout('grid')}
                        >
                            Grid
                        </ViewSwitchButton>
                        <ViewSwitchButton
                            type="button"
                            $active={journalLayout === 'grid3'}
                            onClick={() => setJournalLayout('grid3')}
                        >
                            3 Grid
                        </ViewSwitchButton>
                    </ViewSwitch>
                </JournalToolbar>
            )}

            {workspaceMode === 'backtest' ? (
                <BacktestView />
            ) : (
                <>
            {journalTradesByDate.map((day) => (
                <div key={day.date} style={{ marginBottom: '60px' }}>
                    <h3 style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        marginBottom: '24px',
                        color: 'white',
                        paddingLeft: '16px',
                        borderLeft: '4px solid #fff'
                    }}>
                        {formatDateHeader(day.date)}
                    </h3>

                    <JournalPostsContainer $layout={journalLayout}>
                        {day.trades.map((trade) => (
                            <PostCard key={trade.id}>
                                <PostHeader>
                                    <StatusIndicator status={trade.status}>
                                        <div className="status-dot" />
                                        <span className="status-text">
                                            {trade.status === 'win' ? 'Profitable Trade' :
                                                trade.status === 'loss' ? 'Learning Experience' : 'No Trade'}
                                        </span>
                                    </StatusIndicator>

                                    <PostActions>
                                        <PostEditButton onClick={() => onEditTrade(trade.id)}>
                                            <Pencil size={16} />
                                            Edit
                                        </PostEditButton>

                                        <PostDeleteButton onClick={() =>{
                                            // dialog to confirm deletion
                                            if (window.confirm('Are you sure you want to delete this journal entry? This action cannot be undone.')) {
                                                deleteTrade(trade.id);
                                            }

                                        }
                                              
                                        }
                                            
                                            >
                                            <Trash2 size={16} />
                                            Delete
                                        </PostDeleteButton>
                                    </PostActions>
                                </PostHeader>

                                <PostContent>
                                    {/* Render stacked preview when multiple images exist, fallback to single image */}
                                    {(() => {
                                        const imgs = (trade as any).images && Array.isArray((trade as any).images) ? (trade as any).images.filter((id: string) => imageUrls[id]) : [] as string[];

                                        if (imgs.length > 1) {
                                                const previewIds = imgs.slice(0, 3);
                                                const remaining = imgs.length - previewIds.length;

                                                return (
                                                    <ImageSection
                                                        onClick={() => handleImageClick(trade.id)}
                                                        onMouseEnter={() => setHoveredStack(trade.id)}
                                                        onMouseLeave={() => setHoveredStack(prev => prev === trade.id ? null : prev)}
                                                        style={{ position: 'relative', cursor: 'pointer', padding: 12, display: 'flex', justifyContent: 'center', border: 'none', background: 'transparent' }}
                                                    >
                                                            <div style={{ position: 'relative', width: '100%', maxWidth: 720, height: 320, display: 'block', margin: '0 auto' }}>
                                                                {/* subtle darker backplate */}
                                                                <div style={{ position: 'absolute', left: 18, right: 18, top: 18, bottom: 18, borderRadius: 14, background: 'rgba(0,0,0,0.24)', transform: 'rotate(-1deg)', zIndex: 5, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.02)' }} />
                                                                {previewIds.map((id: string, idx: number) => {
    const rotations = [-3, 3, -2];
    const offsets = [0, 10, 20];
    const isTop = idx === 0;                     // first image is topmost
    const hovered = hoveredStack === trade.id;
    const style: React.CSSProperties = {
        position: 'absolute',
        left: offsets[idx],
        top: offsets[idx] / 2,
        width: `calc(100% - ${offsets[idx] * 2}px)`,
        height: `calc(100% - ${offsets[idx] + 24}px)`,
        objectFit: 'cover',
        borderRadius: 12,
        boxShadow: '0 26px 70px rgba(0,0,0,0.72)',
        transform: `rotate(${rotations[idx]}deg) ${isTop && hovered ? ' translateY(-8px) scale(1.02)' : ''}`,
        border: 'none',
        zIndex: 10 + (previewIds.length - 1 - idx), // first image on top
        transition: 'transform 180ms ease, box-shadow 180ms ease',
    };

  

    return <img key={id} src={imageUrls[id]} alt={`preview-${idx}`} style={style} />;
})}

                                                                {remaining > 0 && (
                                                                    <div style={{ position: 'absolute', right: 12, top: 12, background: 'rgba(0,0,0,0.72)', color: 'white', padding: '6px 10px', borderRadius: 999, fontSize: 12, zIndex: 80, boxShadow: '0 6px 18px rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.06)' }}>
                                                                        +{remaining}
                                                                    </div>
                                                                )}
                                                            </div>
                                                    </ImageSection>
                                                );
                                            }

                                        // Single image in images[]
                                        if (imgs.length === 1) {
                                            const id = imgs[0];
                                            return (
                                                <ImageSection onClick={() => handleImageClick(trade.id)} style={{ position: 'relative' }}>
                                                    <PostImage src={imageUrls[id]} alt="Trade chart" />
                                                </ImageSection>
                                            );
                                        }

                                        // Fallback to legacy imageId
                                        if (trade.imageId) {
                                            return imageUrls[trade.imageId] ? (
                                                <ImageSection onClick={() => handleImageClick(trade.id)} style={{ position: 'relative' }}>
                                                    <PostImage src={imageUrls[trade.imageId]} alt="Trade chart" />
                                                    {((trade as any).images && (trade as any).images.length > 1) && (
                                                        <div style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.45)', padding: '6px 8px', borderRadius: 999, display: 'flex', alignItems: 'center', gap: 8 }}>
                                                            <span style={{ fontSize: 12, color: 'white' }}>{(trade as any).images.length}</span>
                                                            <ChevronRight size={18} color="white" />
                                                        </div>
                                                    )}
                                                </ImageSection>
                                            ) : (
                                                <ImageSection style={{ cursor: 'default', padding: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                                                    <div style={{ width: '100%', height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.02)', borderRadius: 8, color: '#A1A1AA' }}>
                                                        Image unavailable
                                                    </div>
                                                    <div style={{ display: 'flex', gap: 8 }}>
                                                        {handleReloadImage && (
                                                            <button onClick={() => handleReloadImage(trade.id)} style={{ padding: '8px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.06)', color: 'white', cursor: 'pointer' }}>
                                                                Retry
                                                            </button>
                                                        )}
                                                        {handleRemoveImage && (
                                                            <button onClick={() => handleRemoveImage(trade.id)} style={{ padding: '8px 12px', borderRadius: 8, background: 'transparent', border: '1px solid rgba(255,255,255,0.06)', color: 'white', cursor: 'pointer' }}>
                                                                Remove image
                                                            </button>
                                                        )}
                                                    </div>
                                                </ImageSection>
                                            );
                                        }

                                        return null;
                                    })()}

                                    {trade.notes && (
                                        (() => {
                                            const isExpanded = !!expandedNotes[trade.id];
                                            const isLongNote = trade.notes.length > 220 || trade.notes.split('\n').length > 4;

                                            return (
                                                <NotesSection $hasImage={!!trade.imageId || ((trade as any).images && (trade as any).images.length > 0)}>
                                                    <NotesHeader>
                                                        <FileText size={16} />
                                                        Trade Notes
                                                        {isLongNote && (
                                                            <button
                                                                type="button"
                                                                onClick={() => toggleNoteExpansion(trade.id)}
                                                                style={{
                                                                    display: 'inline-flex',
                                                                    alignItems: 'center',
                                                                    justifyContent: 'center',
                                                                    gap: 6,
                                                                    marginLeft: 'auto',
                                                                    padding: '6px 10px',
                                                                    borderRadius: 999,
                                                                    border: '1px solid rgba(255,255,255,0.14)',
                                                                    background: 'rgba(255,255,255,0.08)',
                                                                    backdropFilter: 'blur(10px)',
                                                                    WebkitBackdropFilter: 'blur(10px)',
                                                                    color: 'white',
                                                                    fontSize: '0.78rem',
                                                                    fontWeight: 700,
                                                                    cursor: 'pointer',
                                                                    whiteSpace: 'nowrap',
                                                                }}
                                                            >
                                                                {isExpanded ? <><ChevronUp size={14} /> See less</> : <><ChevronDown size={14} /> See more</>}
                                                            </button>
                                                        )}
                                                    </NotesHeader>
                                                    <NotesContent $expanded={isExpanded} $collapsible={isLongNote}>
                                                        {trade.notes}
                                                    </NotesContent>
                                                </NotesSection>
                                            );
                                        })()
                                    )}

                                    {trade.voiceNoteId && voiceUrls && voiceUrls[trade.voiceNoteId] && (
                                         <VoicePlayer
                                             id={trade.voiceNoteId}
                                             src={voiceUrls[trade.voiceNoteId]}
                                             currentlyPlayingId={currentlyPlayingVoiceId}
                                             onPlay={setCurrentlyPlayingVoiceId}
                                         />
                                    )}
                                </PostContent>
                            </PostCard>
                        ))}
                    </JournalPostsContainer>
                </div>
            ))}

            {journalTradesByDate.length === 0 && (
                <div style={{
                    textAlign: 'center',
                    padding: '80px 20px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    borderRadius: '24px',
                    border: '1px solid rgba(255, 255, 255, 0.08)'
                }}>
                    <Zap size={64} style={{ marginBottom: '24px', opacity: 0.3 }} />
                    <h3 style={{ color: 'white', marginBottom: '8px', fontSize: '1.5rem', fontWeight: '700' }}>
                        No Journal Entries
                    </h3>
                    <p style={{ color: '#A1A1AA' }}>
                        Add your first journal entry to get started!
                    </p>
                </div>
            )}
                </>
            )}
        </div>
    );
};

export default JournalView;
