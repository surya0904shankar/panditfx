import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { X, Calendar, Zap, Check, TriangleAlert } from 'lucide-react';

// ---------- Theme & Animations ----------
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const theme = {
  colors: {
    surface: 'rgba(18, 18, 18, 0.6)',
    surfaceHighlight: 'rgba(30, 30, 30, 0.6)',
    primary: '#FFFFFF',
    success: '#22C55E',
    danger: '#EF4444',
    text: {
      primary: '#FFFFFF',
      secondary: '#A1A1AA',
      tertiary: '#52525B',
    },
    border: 'rgba(255, 255, 255, 0.08)',
    borderHover: 'rgba(255, 255, 255, 0.15)',
  },
  radius: {
    md: '8px',
    lg: '16px',
    xl: '24px',
  },
  blur: 'backdrop-filter: blur(12px);',
};

// ---------- Extension Banner (unchanged) ----------
const ExtensionBanner = styled.div`
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 24px;
  margin-bottom: 32px;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background:
    radial-gradient(circle at top left, rgba(59, 130, 246, 0.22), transparent 34%),
    linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(2, 6, 23, 0.78));
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.35);

  @media (max-width: 720px) {
    display: grid;
    gap: 18px;
    padding: 18px;
    border-radius: 20px;
  }
`;

const ExtensionCloseButton = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  border: none;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s ease;

  @media (max-width: 720px) {
    top: 10px;
    right: 10px;
  }
`;

const ExtensionContent = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  min-width: 0;
  flex: 1 1 400px;
  padding-right: 28px;

  @media (max-width: 720px) {
    align-items: flex-start;
    gap: 14px;
    padding-right: 36px;
  }
`;

const ExtensionIcon = styled.div`
  width: 54px;
  height: 54px;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.3);
  flex: 0 0 auto;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  @media (max-width: 420px) {
    width: 46px;
    height: 46px;
    border-radius: 14px;
  }
`;

const ExtensionTitle = styled.h3`
  color: white;
  margin: 0 0 6px;
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  @media (max-width: 420px) {
    font-size: 1rem;
  }
`;

const ExtensionBadge = styled.span`
  font-size: 0.72rem;
  font-weight: 600;
  background: rgba(74, 222, 128, 0.12);
  color: #4ade80;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid rgba(74, 222, 128, 0.25);
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;

const ExtensionDescription = styled.p`
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.4;

  @media (max-width: 420px) {
    font-size: 0.82rem;
  }
`;

const ExtensionDownloadLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: white;
  color: #0f172a;
  padding: 12px 24px;
  border-radius: 12px;
  font-weight: 700;
  font-size: 0.9rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  cursor: pointer;
  text-decoration: none;
  box-shadow: 0 4px 16px rgba(255, 255, 255, 0.15);
  transition: all 0.2s ease;
  white-space: nowrap;
  flex: 0 0 auto;

  @media (max-width: 720px) {
    width: 100%;
    padding: 13px 16px;
  }
`;

const ExtensionStoreIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  border-radius: 6px;
  padding: 2px;
  width: 22px;
  height: 22px;
  flex-shrink: 0;

  img {
    object-fit: contain;
    display: block;
  }
`;

// ---------- Table Styles ----------
const Table = styled.div`
  background: ${theme.colors.surface};
  border-radius: ${theme.radius.xl};
  border: 1px solid ${theme.colors.border};
  overflow: hidden;
  ${theme.blur}
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  
  @media (max-width: 768px) {
    border-radius: ${theme.radius.lg};
  }
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 140px 1fr 100px;
  align-items: center;
  padding: 20px 32px;
  border-bottom: 1px solid ${theme.colors.border};
  transition: background 0.2s ease;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    background: rgba(255, 255, 255, 0.03);
  }

  @media (max-width: 768px) {
    display: grid;
    grid-template-columns: 1fr auto;
    grid-template-areas:
      "date count"
      "bubbles bubbles";
    gap: 16px;
    padding: 16px 20px;
    width: 100%;
  }
`;

const DateCell = styled.div`
  font-weight: 600;
  color: ${theme.colors.text.primary};
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.95rem;
  
  svg {
    color: ${theme.colors.text.tertiary};
  }

  @media (max-width: 768px) {
    grid-area: date;
  }
`;

const BubblesContainer = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    grid-area: bubbles;
  }
`;

const BubbleWrapper = styled.div`
  position: relative;
  display: inline-block;
`;

const Bubble = styled.div<{ status?: string }>`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid transparent;
  
  background: ${props => {
    switch (props.status) {
      case 'win': return 'rgba(0, 255, 170, 0.2)';
      case 'loss': return 'rgba(239, 68, 68, 0.15)';
      default: return 'rgba(255, 255, 255, 0.03)';
    }
  }};
  
  color: ${props => {
    switch (props.status) {
      case 'win': return theme.colors.success;
      case 'loss': return theme.colors.danger;
      default: return theme.colors.text.tertiary;
    }
  }};
  
  border-color: ${props => {
    switch (props.status) {
      case 'win': return 'rgba(34, 197, 94, 0.2)';
      case 'loss': return 'rgba(239, 68, 68, 0.2)';
      default: return 'transparent';
    }
  }};
  
  &:hover {
    transform: translateY(-2px);
    background: ${props => {
      switch (props.status) {
        case 'win': return 'rgba(34, 197, 94, 0.25)';
        case 'loss': return 'rgba(239, 68, 68, 0.25)';
        default: return 'rgba(255, 255, 255, 0.08)';
      }
    }};
  }
`;

const TradeCount = styled.div`
  text-align: right;
  font-size: 1rem;
  color: #94a3b8;
  font-weight: 600;

  @media (max-width: 768px) {
    grid-area: count;
  }
`;

// ---------- Types ----------
interface JournalEntry {
  id: string;
  date: string;
  status: 'win' | 'loss' | 'none';
  notes: string;
  createdAt: number;
}

// ---------- DashboardView ----------
const DashboardView: React.FC = () => {
  const [showExtensionBanner, setShowExtensionBanner] = useState(true);

  const dismissExtensionBanner = () => {
    setShowExtensionBanner(false);
  };

  // Read from localStorage
  const journal: JournalEntry[] = JSON.parse(
    localStorage.getItem('tradingJournal') || '[]'
  );

  // Group by date
  const tradesByDate: { [date: string]: JournalEntry[] } = {};
  journal.forEach((entry) => {
    if (!tradesByDate[entry.date]) {
      tradesByDate[entry.date] = [];
    }
    tradesByDate[entry.date].push(entry);
  });

  // Get sorted dates (descending)
  const sortedDates = Object.keys(tradesByDate).sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  );
  // Compute summary stats
const totalRulesFollowed = journal.filter(t => t.status === 'win').length;
const totalRulesNotFollowed = journal.filter(t => t.status === 'loss').length;
const totalNoTrade = journal.filter(t => t.status === 'none').length;

  const handleBubbleHover = (trade: JournalEntry, e: React.MouseEvent) => {
    console.log('Hover:', trade);
  };

  const handleBubbleLeave = () => {
    console.log('Leave');
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
    {journal.length > 0 && (
        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '140px', background: 'rgba(34, 197, 94, 0.08)', border: '1px solid rgba(34, 197, 94, 0.2)', borderRadius: '16px', padding: '20px 24px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <Check size={22} color="#22C55E" />
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: '700', color: '#22C55E' }}>{totalRulesFollowed}</div>
              <div style={{ fontSize: '0.78rem', color: '#A1A1AA', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Rules Followed</div>
            </div>
          </div>
          <div style={{ flex: 1, minWidth: '140px', background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '16px', padding: '20px 24px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <TriangleAlert size={22} color="#EF4444" />
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: '700', color: '#EF4444' }}>{totalRulesNotFollowed}</div>
              <div style={{ fontSize: '0.78rem', color: '#A1A1AA', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Rules Not Followed</div>
            </div>
          </div>
          <div style={{ flex: 1, minWidth: '140px', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '20px 24px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <Calendar size={22} color="#A1A1AA" />
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: '700', color: '#A1A1AA' }}>{totalNoTrade}</div>
              <div style={{ fontSize: '0.78rem', color: '#A1A1AA', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>No Trade</div>
            </div>
          </div>
        </div>
      )}
      {showExtensionBanner && (
        <ExtensionBanner>
          <ExtensionCloseButton
            type="button"
            onClick={dismissExtensionBanner}
            aria-label="Dismiss banner"
          >
            <X size={16} />
          </ExtensionCloseButton>

          <ExtensionContent>
            <ExtensionIcon>
              <img src="/icon.png" alt="Extension icon" width={54} height={54} />
            </ExtensionIcon>
            <div>
              <ExtensionTitle>
                Futures Position Sizer
                <ExtensionBadge>Now Live</ExtensionBadge>
              </ExtensionTitle>
              <ExtensionDescription>
                Calculate lot sizes and manage risk for futures prop firms — now available on the Chrome Web Store.
              </ExtensionDescription>
            </div>
          </ExtensionContent>

          <ExtensionDownloadLink
            href="https://chromewebstore.google.com/detail/futures-position-sizer/hakpjcngpemngakpladpopboiidkldhn?authuser=0&hl=en-GB"
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExtensionStoreIcon>
              <img src="/home-hero.svg" alt="Chrome Web Store" width={25} height={25} />
            </ExtensionStoreIcon>
            <span>Download from Store</span>
          </ExtensionDownloadLink>
        </ExtensionBanner>
      )}

      <Table>
        {sortedDates.map((date) => {
          const dateObj = new Date(date);
          const day = dateObj.getDate();
          const month = dateObj.toLocaleString('default', { month: 'short' });
          const isToday = date === new Date().toISOString().split('T')[0];

          // Sort trades by createdAt (ascending)
          const dateTrades = [...tradesByDate[date]].sort(
            (a, b) => a.createdAt - b.createdAt
          );
          const emptySlots = Math.max(0, 10 - dateTrades.length);

          return (
            <TableRow key={date}>
              <DateCell>
                {isToday ? <Zap size={18} color="#00d4ff" /> : <Calendar size={18} />}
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
                      {trade.status === 'win' && <Check size={16} />}
                      {trade.status === 'loss' && <TriangleAlert size={16} />}
                      {/* status === 'none' renders nothing -> empty gray bubble */}
                    </Bubble>
                  </BubbleWrapper>
                ))}
                {Array.from({ length: emptySlots }).map((_, index) => (
                  <Bubble key={`empty-${index}`} />
                ))}
              </BubblesContainer>

              <TradeCount>{dateTrades.length}/10</TradeCount>
            </TableRow>
          );
        })}
      </Table>
    </div>
  );
};

export default DashboardView;