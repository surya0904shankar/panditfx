import { useState, useRef, useEffect } from 'react';
import {
  AppContainer, Container, HeaderRow, Title, ControlsContainer, ViewToggle, ToggleButton,
  AddJournalButton, DialogOverlay, Dialog, DialogTitle, FormGroup, Label, StatusToggle,
  StatusButton, TextArea, ImagePreview, PreviewImage, FileInput, UploadButton, DialogActions,
  Button, Table, TableRow, DateCell, BubblesContainer, BubbleWrapper, Bubble, PostsContainer,
  PostCard, PostHeader, StatusIndicator, PostContent, ImageSection, ImageOverlay, NotesSection,
  NotesHeader, NotesContent, PostImage, PostDeleteButton, TooltipContainer, Tooltip,
  TooltipImageContainer, TooltipImage, TooltipImageOverlay, TooltipImageHint, TradeNotes,
  NotesIcon, TooltipDeleteButton, TooltipStatusBadge, StatusDot, FullScreenOverlay,
  FullScreenImage, CloseButton, FooterContainer, FooterText, FooterQuote, TradeCount
} from './App.styles';
import Footer from './Footer';
import { Calendar, Plus, FileText, Trash2, Grid, List, Zap, TrendingUp, TrendingDown, Save, Upload, X, ZoomIn } from 'lucide-react';


const openDB = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('TradingJournalDB', 1);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('images')) {
        db.createObjectStore('images', { keyPath: 'id' });
      }
    };
  });
};

const saveImageToDB = async (id, file) => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['images'], 'readwrite');
    const store = transaction.objectStore('images');
    const request = store.put({ id, file, timestamp: Date.now() });

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve();
  });
};

const getImageFromDB = async (id) => {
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

const deleteImageFromDB = async (id) => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['images'], 'readwrite');
    const store = transaction.objectStore('images');
    const request = store.delete(id);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve();
  });
};

function App() {
  const [trades, setTrades] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedTrades = localStorage.getItem('tradingJournal');
        if (savedTrades) {
          return JSON.parse(savedTrades);
        }
      } catch (error) {
        console.error('Error loading trades from localStorage:', error);
        localStorage.removeItem('tradingJournal');
      }
    }
    return [];
  });

  const [hoveredTrade, setHoveredTrade] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const [viewMode, setViewMode] = useState('table');
  const [showDialog, setShowDialog] = useState(false);
  const [fullScreenImage, setFullScreenImage] = useState(null);
  const [formData, setFormData] = useState({
    status: 'none',
    image: '',
    notes: ''
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [imageUrls, setImageUrls] = useState({});
  const tooltipRef = useRef(null);
  const hoverTimeoutRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const loadImages = async () => {
      const urls = {};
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

    loadImages();
  }, [trades]);

  useEffect(() => {
    try {
      localStorage.setItem('tradingJournal', JSON.stringify(trades));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      alert('Storage limit reached. Please delete some old entries.');
    }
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
    setFormData({
      status: 'none',
      image: '',
      notes: ''
    });
    setSelectedFile(null);
    setShowDialog(true);
  };

  const closeDialog = () => {
    setShowDialog(false);
    if (formData.image && formData.image.startsWith('blob:')) {
      URL.revokeObjectURL(formData.image);
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const today = new Date().toISOString().split('T')[0];

    if (formData.status !== 'none') {
      const todayTrades = trades.filter(trade => trade.date === today && trade.status !== 'none');
      if (todayTrades.length >= 10) {
        alert('Daily limit of 10 trades reached!');
        return;
      }
    }

    if (formData.status === 'none' && !selectedFile && !formData.notes.trim()) {
      alert('Please add an image or notes for "No Trade" entries.');
      return;
    }

    const tradeId = Math.random().toString(36).substr(2, 9);

    let imageId = null;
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

    const newTrade = {
      id: tradeId,
      date: today,
      status: formData.status,
      imageId: imageId,
      notes: formData.notes,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      createdAt: Date.now()
    };

    setTrades(prevTrades => [...prevTrades, newTrade]);

    if (selectedFile) {
      const url = URL.createObjectURL(selectedFile);
      setImageUrls(prev => ({ ...prev, [imageId]: url }));
    }

    closeDialog();
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      const objectURL = URL.createObjectURL(file);
      handleInputChange('image', objectURL);
    }
  };

  const deleteTrade = async (tradeId) => {
    const tradeToDelete = trades.find(trade => trade.id === tradeId);

    if (tradeToDelete && tradeToDelete.imageId) {
      try {
        await deleteImageFromDB(tradeToDelete.imageId);
        if (imageUrls[tradeToDelete.imageId]) {
          URL.revokeObjectURL(imageUrls[tradeToDelete.imageId]);
        }
        setImageUrls(prev => {
          const newUrls = { ...prev };
          delete newUrls[tradeToDelete.imageId];
          return newUrls;
        });
      } catch (error) {
        console.error('Error deleting image from DB:', error);
      }
    }

    setTrades(prevTrades => prevTrades.filter(trade => trade.id !== tradeId));
    setHoveredTrade(null);
  };

  const handleBubbleHover = (trade, event) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }

    const bubbleRect = event.currentTarget.getBoundingClientRect();
    let x = bubbleRect.left + (bubbleRect.width / 2);
    const y = bubbleRect.bottom; // Position below the bubble

    const tooltipWidth = 380;
    const margin = 20;

    // Prevent tooltip from going off-screen horizontally
    if (x - tooltipWidth / 2 < margin) {
      x = tooltipWidth / 2 + margin;
    } else if (x + tooltipWidth / 2 > window.innerWidth - margin) {
      x = window.innerWidth - tooltipWidth / 2 - margin;
    }

    // Prevent tooltip from going off-screen vertically (bottom)
    const tooltipHeight = 250; // Approximate height
    if (y + tooltipHeight > window.innerHeight - margin) {
      // If it would go off the bottom, position above instead
      setTooltipPosition({ x, y: bubbleRect.top - 10 });
    } else {
      setTooltipPosition({ x, y });
    }

    setHoveredTrade(trade);
  };

  const handleBubbleLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredTrade(null);
    }, 150);
  };

  const handleTooltipEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
  };

  const handleTooltipLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredTrade(null);
    }, 150);
  };

  const handleImageClick = (imageUrl) => {
    setFullScreenImage(imageUrl);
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

  const getTradesForDate = (date) => {
    return trades
      .filter(trade => trade.date === date && trade.status !== 'none')
      .sort((a, b) => b.createdAt - a.createdAt);
  };

  const getJournalTradesForDate = (date) => {
    return trades
      .filter(trade => trade.date === date)
      .filter(trade => trade.imageId || trade.notes)
      .sort((a, b) => b.createdAt - a.createdAt);
  };

  const formatDateHeader = (date) => {
    const today = new Date().toISOString().split('T')[0];
    if (date === today) {
      return 'Today';
    }

    const dateObj = new Date(date);
    return dateObj.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const recentDates = getRecentDates();
  const journalTradesByDate = recentDates.map(date => ({
    date,
    trades: getJournalTradesForDate(date)
  })).filter(day => day.trades.length > 0);

  return (
    <AppContainer>
      <Container>
        <HeaderRow>
          <Title onClick={() => setViewMode('table')}>
            Trading Journal
          </Title>

          <ControlsContainer>
            <ViewToggle>
              <ToggleButton
                active={viewMode === 'table'}
                onClick={() => setViewMode('table')}
              >
                <Grid size={20} />
                Dashboard
              </ToggleButton>
              <ToggleButton
                active={viewMode === 'post'}
                onClick={() => setViewMode('post')}
              >
                <List size={20} />
                Journal
              </ToggleButton>
            </ViewToggle>

            <AddJournalButton onClick={openDialog}>
              <Plus size={22} />
              Add Journal Entry
            </AddJournalButton>
          </ControlsContainer>
        </HeaderRow>

        {viewMode === 'table' ? (
          <Table>
            {recentDates.map((date) => {
              const dateObj = new Date(date);
              const day = dateObj.getDate();
              const month = dateObj.toLocaleString('default', { month: 'short' });
              const isToday = date === new Date().toISOString().split('T')[0];

              const dateTrades = getTradesForDate(date);
              const emptySlots = 10 - dateTrades.length;

              return (
                <TableRow key={date}>
                  <DateCell>
                    {isToday && <Zap size={18} color="#00d4ff" />}
                    {!isToday && <Calendar size={18} />}
                    {day} {month}
                  </DateCell>

                  <BubblesContainer>
                    {dateTrades.map((trade) => (
                      <BubbleWrapper
                        key={trade.id}
                        onMouseEnter={(e) => handleBubbleHover(trade, e)}
                        onMouseLeave={handleBubbleLeave}
                      >
                        <Bubble status={trade.status}>
                          {trade.status === 'win' ? 'W' : 'L'}
                        </Bubble>
                      </BubbleWrapper>
                    ))}
                    {Array.from({ length: emptySlots }).map((_, index) => (
                      <Bubble key={`empty-${index}`} />
                    ))}
                  </BubblesContainer>

                  <TradeCount>
                    {dateTrades.length}/10
                  </TradeCount>
                </TableRow>
              );
            })}
          </Table>
        ) : (
          <PostsContainer>
            {journalTradesByDate.map((day) => (
              <div key={day.date}>
                <h3 style={{
                  color: '#e2e8f0',
                  marginBottom: '20px',
                  paddingLeft: '15px',
                  borderLeft: '4px solid #0066ff',
                  fontSize: '1.3rem',
                  fontWeight: '700'
                }}>
                  {formatDateHeader(day.date)}
                </h3>
                {day.trades.map((trade) => (
                  <PostCard key={trade.id} status={trade.status}>
                    <PostHeader>
                      <StatusIndicator status={trade.status}>
                        <div className="status-dot" />
                        <span className="status-text">
                          {trade.status === 'win'
                            ? 'Profitable Trade'
                            : trade.status === 'loss'
                              ? 'Learning Experience'
                              : 'No Trade'}
                        </span>
                      </StatusIndicator>
                      <PostDeleteButton onClick={() => deleteTrade(trade.id)}>
                        <Trash2 size={16} />
                        Delete
                      </PostDeleteButton>
                    </PostHeader>

                    <PostContent>
                      {trade.imageId && imageUrls[trade.imageId] && (
                        <ImageSection onClick={() => handleImageClick(imageUrls[trade.imageId])}>
                          <PostImage
                            src={imageUrls[trade.imageId]}
                            alt="Trade chart"
                            onError={(e) => {
                              console.error('Error loading image:', trade.imageId);
                              e.target.style.display = 'none';
                            }}
                          />
                          <ImageOverlay>
                            <div className="zoom-hint">
                              <ZoomIn size={20} />
                              Click to view full screen
                            </div>
                          </ImageOverlay>
                        </ImageSection>
                      )}

                      {trade.notes && (
                        <NotesSection hasImage={!!trade.imageId}>
                          <NotesHeader>
                            <FileText size={18} />
                            <span>Trade Notes</span>
                          </NotesHeader>
                          <NotesContent>
                            {trade.notes}
                          </NotesContent>
                        </NotesSection>
                      )}
                    </PostContent>
                  </PostCard>
                ))}
              </div>
            ))}
            {journalTradesByDate.length === 0 && (
              <div style={{
                textAlign: 'center',
                padding: '80px 20px',
                color: '#94a3b8',
                background: 'rgba(255, 255, 255, 0.03)',
                borderRadius: '24px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(20px)'
              }}>
                <Zap size={64} style={{ marginBottom: '20px', opacity: 0.5 }} />
                <h3 style={{ color: '#e2e8f0', marginBottom: '10px', fontSize: '1.5rem' }}>No Journal Entries</h3>
                <p style={{ fontSize: '1.1rem' }}>Add your first journal entry to get started!</p>
              </div>
            )}
          </PostsContainer>
        )}

        {showDialog && (
          <DialogOverlay onClick={closeDialog}>
            <Dialog onClick={(e) => e.stopPropagation()}>
              <DialogTitle>Add Journal Entry</DialogTitle>
              <form onSubmit={handleFormSubmit}>
                <StatusToggle>
                  <StatusButton
                    type="button"
                    variant="win"
                    active={formData.status === 'win'}
                    onClick={() => handleInputChange('status', 'win')}
                  >
                    <TrendingUp size={18} />
                    Win
                  </StatusButton>
                  <StatusButton
                    type="button"
                    variant="loss"
                    active={formData.status === 'loss'}
                    onClick={() => handleInputChange('status', 'loss')}
                  >
                    <TrendingDown size={18} />
                    Loss
                  </StatusButton>
                  <StatusButton
                    type="button"
                    variant="none"
                    active={formData.status === 'none'}
                    onClick={() => handleInputChange('status', 'none')}
                  >
                    <Calendar size={18} />
                    No Trade
                  </StatusButton>
                </StatusToggle>

                <FormGroup>
                  <Label>Upload Image (Optional)</Label>
                  <UploadButton htmlFor="image-upload">
                    <Upload size={18} />
                    Choose Image
                  </UploadButton>
                  <FileInput
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                  />
                </FormGroup>

                {formData.image && (
                  <ImagePreview onClick={() => {
                    handleInputChange('image', '');
                    setSelectedFile(null);
                    if (formData.image.startsWith('blob:')) {
                      URL.revokeObjectURL(formData.image);
                    }
                  }}>
                    <PreviewImage src={formData.image} alt="Preview" />
                  </ImagePreview>
                )}

                <FormGroup>
                  <Label>Notes (Optional)</Label>
                  <TextArea
                    placeholder="Add your trade notes..."
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                  />
                </FormGroup>

                <DialogActions>
                  <Button type="button" className="secondary" onClick={closeDialog}>
                    Cancel
                  </Button>
                  <Button type="submit" className="primary">
                    <Save size={18} />
                    Save Entry
                  </Button>
                </DialogActions>
              </form>
            </Dialog>
          </DialogOverlay>
        )}

        {viewMode === 'table' && hoveredTrade && (
          <TooltipContainer
            visible={!!hoveredTrade}
            x={tooltipPosition.x}
            y={tooltipPosition.y}
            onMouseEnter={handleTooltipEnter}
            onMouseLeave={handleTooltipLeave}
          >
            <Tooltip
              ref={tooltipRef}
              status={hoveredTrade?.status}
              visible={!!hoveredTrade}
            >
              {hoveredTrade && (
                <>
                  <TooltipDeleteButton onClick={() => deleteTrade(hoveredTrade.id)}>
                    <Trash2 size={16} />
                  </TooltipDeleteButton>

                  <TooltipStatusBadge status={hoveredTrade.status}>
                    <StatusDot status={hoveredTrade.status} />
                    {hoveredTrade.status === 'win'
                      ? 'Profitable Trade'
                      : hoveredTrade.status === 'loss'
                        ? 'Learning Experience'
                        : 'Market Analysis'}
                    <span style={{ marginLeft: '4px', opacity: 0.7 }}>
                      • {hoveredTrade.timestamp}
                    </span>
                  </TooltipStatusBadge>

                  {hoveredTrade.imageId && imageUrls[hoveredTrade.imageId] && (
                    <TooltipImageContainer
                      onClick={() => handleImageClick(imageUrls[hoveredTrade.imageId])}
                    >
                      <TooltipImage
                        src={imageUrls[hoveredTrade.imageId]}
                        alt="Trade chart"
                        onError={(e) => {
                          console.error('Error loading image in tooltip:', hoveredTrade.imageId);
                          e.target.style.display = 'none';
                        }}
                      />
                      <TooltipImageOverlay className="tooltip-image-overlay">
                        <TooltipImageHint className="tooltip-image-hint">
                          <ZoomIn size={16} />
                          Click to expand
                        </TooltipImageHint>
                      </TooltipImageOverlay>
                    </TooltipImageContainer>
                  )}

                  {hoveredTrade.notes && (
                    <TradeNotes>
                      <NotesIcon status={hoveredTrade.status}>
                        <FileText size={14} />
                      </NotesIcon>
                      <span>{hoveredTrade.notes}</span>
                    </TradeNotes>
                  )}

                  {!hoveredTrade.notes && !hoveredTrade.imageId && (
                    <div style={{
                      textAlign: 'center',
                      color: '#94a3b8',
                      padding: '40px 20px',
                      fontStyle: 'italic',
                      fontSize: '0.9rem'
                    }}>
                      No additional notes or images for this trade
                    </div>
                  )}
                </>
              )}
            </Tooltip>
          </TooltipContainer>
        )}

        {fullScreenImage && (
          <FullScreenOverlay onClick={() => setFullScreenImage(null)}>
            <FullScreenImage
              src={fullScreenImage}
              alt="Full screen trade chart"
              onClick={(e) => e.stopPropagation()}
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

export default App;