import React, { useState } from 'react';
import { Trade } from '@/types';
import { Trash2, ZoomIn, FileText, Zap, Pencil } from 'lucide-react';
import {
    JournalPostsContainer,
    PostCard,
    PostHeader,
    StatusIndicator,
    PostContent,
    ImageSection,
    ImageOverlay,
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
    journalTradesByDate: { date: string; trades: Trade[] }[];
    imageUrls: Record<string, string>;
    deleteTrade: (id: string) => void;
    onEditTrade: (id: string) => void;
    handleImageClick: (tradeId: string) => void;
    handleReloadImage?: (tradeId: string) => void;
    handleRemoveImage?: (tradeId: string) => void;
    formatDateHeader: (date: string) => string;
}

const JournalView: React.FC<JournalViewProps> = ({
    journalTradesByDate,
    imageUrls,
    deleteTrade,
    onEditTrade,
    handleImageClick,
    handleReloadImage,
    handleRemoveImage,
    formatDateHeader
}) => {
    const [journalLayout, setJournalLayout] = useState<'list' | 'grid'>('list');

    return (
        <div style={{ width: '100%', maxWidth: journalLayout === 'grid' ? '1120px' : '800px', margin: '0 auto' }}>
            {journalTradesByDate.length > 0 && (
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
                    </ViewSwitch>
                </JournalToolbar>
            )}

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

                    <JournalPostsContainer $grid={journalLayout === 'grid'}>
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
                                    {trade.imageId ? (
                                        imageUrls[trade.imageId] ? (
                                            <ImageSection onClick={() => handleImageClick(trade.id)}>
                                                <PostImage
                                                    src={imageUrls[trade.imageId]}
                                                    alt="Trade chart"
                                                />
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
                                        )
                                    ) : null}

                                    {trade.notes && (
                                        <NotesSection $hasImage={!!trade.imageId}>
                                            <NotesHeader>
                                                <FileText size={16} />
                                                Trade Notes
                                            </NotesHeader>
                                            <NotesContent>
                                                {trade.notes}
                                            </NotesContent>
                                        </NotesSection>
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
        </div>
    );
};

export default JournalView;
