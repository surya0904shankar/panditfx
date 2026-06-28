import styled from 'styled-components';

const theme = {
  colors: {
    background: '#000000',
    surface: 'rgba(18, 18, 18, 0.6)',
    surfaceHighlight: 'rgba(30, 30, 30, 0.6)',
    primary: '#FFFFFF',
    secondary: '#A1A1AA',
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
    sm: '4px',
    md: '8px',
    lg: '16px',
    xl: '24px',
  },
  blur: 'backdrop-filter: blur(12px);',
};

export const Table = styled.div`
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

export const TableRow = styled.div`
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

export const DateCell = styled.div`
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

export const BubblesContainer = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    grid-area: bubbles;
  }
`;

export const TradeCount = styled.div`
  text-align: right;
  font-size: 1rem;
  color: #94a3b8;
  font-weight: 600;

  @media (max-width: 768px) {
    grid-area: count;
  }
`;

export const BubbleDeleteButton = styled.button`
  position: absolute;
  top: -6px;
  right: -6px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: ${theme.colors.danger};
  border: 1px solid rgba(0, 0, 0, 0.2);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0;
  transition: all 0.2s ease;
  z-index: 10;
  padding: 0;
  
  &:hover {
    transform: scale(1.1);
    filter: brightness(1.2);
  }
`;

export const BubbleWrapper = styled.div`
  position: relative;
  display: inline-block;

  &:hover ${BubbleDeleteButton} {
    opacity: 1;
  }
`;

export const Bubble = styled.div<{ status: 'win' | 'loss' | 'none' }>`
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
      case 'win': return 'rgba(34, 197, 94, 0.15)';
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

export const PostsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  margin-bottom: 60px;
`;

export const JournalToolbar = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    display: none;
  }
`;

export const ViewSwitch = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px;
  border-radius: 12px;
  border: 1px solid ${theme.colors.border};
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(10px);
`;

export const ViewSwitchButton = styled.button<{ $active: boolean }>`
  border: 1px solid ${props => props.$active ? 'rgba(255,255,255,0.22)' : 'transparent'};
  background: ${props => props.$active ? 'rgba(255,255,255,0.16)' : 'transparent'};
  color: ${props => props.$active ? theme.colors.text.primary : theme.colors.text.secondary};
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: ${theme.colors.text.primary};
    background: ${props => props.$active ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.08)'};
  }
`;

export const JournalPostsContainer = styled(PostsContainer)<{ $layout: 'list' | 'grid' | 'grid3' }>`
  grid-template-columns: ${props => props.$layout === 'grid3' ? 'repeat(3, minmax(0, 1fr))' : props.$layout === 'grid' ? 'repeat(2, minmax(0, 1fr))' : '1fr'};
  gap: ${props => props.$layout === 'list' ? '32px' : '22px'};

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const PostCard = styled.div`
  background: rgba(18, 18, 18, 0.6);
  border-radius: ${theme.radius.lg};
  padding: 0;
  border: 1px solid ${theme.colors.border};
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  ${theme.blur}

  &:hover {
    border-color: rgba(255, 255, 255, 0.2);
    transform: translateY(-4px);
    box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5);
  }
`;

export const PostHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid ${theme.colors.border};
  background: rgba(255, 255, 255, 0.02);
`;

export const StatusIndicator = styled.div<{ status: 'win' | 'loss' | 'none' }>`
  display: flex;
  align-items: center;
  gap: 8px;
  
  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${props =>
    props.status === 'win' ? theme.colors.success :
      props.status === 'loss' ? theme.colors.danger :
        theme.colors.text.primary};
    box-shadow: 0 0 10px ${props =>
    props.status === 'win' ? theme.colors.success :
      props.status === 'loss' ? theme.colors.danger :
        theme.colors.text.primary};
  }

  .status-text {
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: ${theme.colors.text.primary};
  }
`;

export const PostContent = styled.div`
  display: flex;
  flex-direction: column;
  
  padding: 0px;
  
  @media (max-width: 768px) {
    padding: 16px;
    gap: 16px;
  }
`;

export const ImageSection = styled.div`
  position: relative;
  // border-radius: ${theme.radius.lg};
  overflow: hidden;
  cursor: pointer;
  // border: 1px solid ${theme.colors.border};
  transition: border-color 0.2s ease;
  width: 100%;
  
  &:hover {
    border-color: rgba(255, 255, 255, 0.3);
  }
`;

export const ImageOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s ease;
  backdrop-filter: blur(2px);
  
  ${ImageSection}:hover & {
    opacity: 1;
  }
`;

export const NotesSection = styled.div<{ $hasImage: boolean }>`
  
      padding: 24px;
  ${props => !props.$hasImage && `
    margin-top: 0;
  `}
`;

export const NotesHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
  color: ${theme.colors.text.tertiary};
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

export const NotesContent = styled.div<{ $expanded: boolean; $collapsible: boolean }>`
  position: relative;
  color: ${theme.colors.text.secondary};
  font-size: 0.95rem;
  line-height: 1.55;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  word-break: break-word;
  max-height: ${props => props.$collapsible && !props.$expanded ? '6.8em' : 'none'};
  overflow: ${props => props.$collapsible && !props.$expanded ? 'hidden' : 'visible'};
  padding-bottom: ${props => props.$collapsible && !props.$expanded ? '18px' : '0'};

  ${props => props.$collapsible && !props.$expanded && `
    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 3em;
      pointer-events: none;
      background: linear-gradient(to bottom, rgba(18, 18, 18, 0), rgba(18, 18, 18, 0.9));
    }
  `}
`;

export const PostImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
`;

export const PostDeleteButton = styled.button`
  background: transparent;
  color: ${theme.colors.text.tertiary};
  border: none;
  padding: 8px 12px;
  border-radius: ${theme.radius.sm};
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;
  font-size: 0.85rem;
  
  &:hover {
    background: rgba(239, 68, 68, 0.1);
    color: ${theme.colors.danger};
  }
`;

export const PostActions = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const PostEditButton = styled.button`
  background: transparent;
  color: ${theme.colors.text.tertiary};
  border: none;
  padding: 8px 12px;
  border-radius: ${theme.radius.sm};
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;
  font-size: 0.85rem;

  &:hover {
    background: rgba(59, 130, 246, 0.12);
    color: #93c5fd;
  }
`;

// Premium Dashboard Styles
export const DashboardHeader = styled.div`
  margin-bottom: 40px;
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  
  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    border-color: rgba(255, 255, 255, 0.2);
    transform: translateY(-2px);
  }
`;

export const StatIconWrapper = styled.div<{ $gradient: string }>`
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props => props.$gradient};
  color: white;
  flex-shrink: 0;
`;

export const StatInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

export const StatValue = styled.div`
  font-size: 1.25rem;
  font-weight: 800;
  color: white;
`;

export const StatLabel = styled.div`
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.5);
  font-weight: 500;
`;

export const SectionTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: white;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const OffersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  
  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

export const OfferCard = styled.div`
  background: #111111;
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: all 0.3s ease;

  &:hover {
    border-color: #3b82f6;
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.1);
  }
`;

export const FirmHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const FirmLogo = styled.div<{ $bgColor?: string }>`
  width: 44px;
  height: 44px;
  background: ${props => props.$bgColor || '#1a1a1a'};
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  
  img {
    width: 70%;
    height: auto;
    object-fit: contain;
  }
`;

export const FirmName = styled.div`
  font-weight: 700;
  font-size: 0.9rem;
  color: white;
`;

export const RatingRow = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.75rem;
  color: #fbbf24;
  font-weight: 700;
`;

export const StarIcon = styled.span`
  color: #fbbf24;
`;

export const PromoPill = styled.div`
  background: linear-gradient(135deg, #e74694 0%, #9061f9 100%);
  color: white;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.7rem;
  font-weight: 700;
  width: fit-content;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

export const CodeWrapper = styled.div`
  background: rgba(0, 0, 0, 0.4);
  border: 1px dashed rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  padding: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }
`;

export const CodeText = styled.span`
  font-family: 'monospace';
  font-weight: 700;
  color: white;
  font-size: 0.85rem;
`;

export const CopyIcon = styled.div`
  color: rgba(255, 255, 255, 0.4);
`;

export const HeroSection = styled.div`
  text-align: center;
  margin-bottom: 48px;
  padding: 40px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
`;

export const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: 900;
  margin-bottom: 16px;
  background: linear-gradient(to right, #ffffff 0%, #a1a1aa 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

export const HeroSubtitle = styled.p`
  font-size: 1.1rem;
  color: #a1a1aa;
  max-width: 600px;
  margin: 0 auto;
`;

export const FeatureList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 8px 0;
`;

export const FeatureItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: #d1d5db;
  
  svg {
    color: #10b981;
  }
`;

export const ActionButtonGroup = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 4px;
`;

export const PrimaryActionButton = styled.button`
  flex: 2;
  background: #3b82f6;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 8px;
  font-weight: 700;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  &:hover {
    background: #2563eb;
    transform: translateY(-1px);
  }
`;

export const SecondaryActionButton = styled.button`
  flex: 1;
  background: rgba(255, 255, 255, 0.05);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 10px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.2);
  }
`;

// Leaderboard Specific Styles

export const PromoBox = styled.div`
  display: flex;
  align-items: center;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  overflow: hidden;
  height: 32px;
`;

export const DiscountTag = styled.div`
  background: linear-gradient(135deg, #f0abfc 0%, #a855f7 50%, #6366f1 100%);
  color: white;
  height: 100%;
  display: flex;
  align-items: center;
  padding: 0 10px;
  font-size: 0.75rem;
  font-weight: 900;
  text-shadow: 0 1px 2px rgba(0,0,0,0.2);
`;

export const CodeBtn = styled.button`
  background: transparent;
  border: none;
  color: white;
  padding: 0 10px;
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  height: 100%;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }

  @media (hover: none) and (pointer: coarse) {
    &:hover {
      background: transparent;
    }
  }
`;

// Premium Comparison Table Styles
export const ComparisonTableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
  margin-top: 24px;
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 12px;
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);

  &::-webkit-scrollbar {
    height: 8px;
  }
  &::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.1);
    border-radius: 4px;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 4px;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

export const ComparisonTable = styled.table`
  width: 100%;
  border-separate: separate;
  border-spacing: 0 8px;
  font-size: 0.875rem;
  min-width: 1000px;
`;

export const ComparisonTableHeader = styled.thead`
  tr {
    background: transparent;
  }
`;

export const ComparisonHeaderTh = styled.th`
  padding: 12px;
  text-align: left;
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.6rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  position: relative;

  &:not(:last-child)::after {
    content: '';
    position: absolute;
    right: 0;
    top: 25%;
    height: 50%;
    width: 1px;
    background: rgba(255, 255, 255, 0.1);
  }
`;

export const ComparisonTableRow = styled.tr<{ $rankType?: 'gold' | 'silver' | 'bronze' | 'none' }>`
  transition: all 0.2s ease;
  
  td {
    background: ${props => {
    if (props.$rankType === 'gold') return 'rgba(255, 186, 0, 0.08)';
    if (props.$rankType === 'silver') return 'rgba(191, 242, 242, 0.08)';
    if (props.$rankType === 'bronze') return 'rgba(242, 191, 166, 0.08)';
    return 'rgba(255, 255, 255, 0.03)';
  }};
  }

  &:hover td {
    background: ${props => {
    if (props.$rankType === 'gold') return 'rgba(255, 186, 0, 0.12)';
    if (props.$rankType === 'silver') return 'rgba(191, 242, 242, 0.12)';
    if (props.$rankType === 'bronze') return 'rgba(242, 191, 166, 0.12)';
    return 'rgba(255, 255, 255, 0.06)';
  }};
  }

`;

export const ComparisonTableTd = styled.td`
  padding: 12px;
  vertical-align: middle;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);

  &:first-child {
    border-left: 1px solid rgba(255, 255, 255, 0.05);
    border-top-left-radius: 12px;
    border-bottom-left-radius: 12px;
  }

  &:last-child {
    border-right: 1px solid rgba(255, 255, 255, 0.05);
    border-top-right-radius: 12px;
    border-bottom-right-radius: 12px;
  }

`;

export const AssetPill = styled.span`
  display: inline-flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.7);
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 0.6rem;
  font-weight: 500;
  margin: 2px;
  border: 1px solid rgba(255, 255, 255, 0.05);
`;

export const AllocationProgress = styled.div<{ $percent: number }>`
  width: 100%;
  max-width: 80px;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
  position: relative;
  overflow: hidden;
  margin-top: 4px;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    height: 100%;
    width: ${props => props.$percent}%;
    background: linear-gradient(90deg, #ec4899, #8b5cf6);
    border-radius: 2px;
  }
`;

export const AllocationValue = styled.div`
  font-size: 0.8rem;
  font-weight: 700;
  color: white;
`;

export const FirmCell = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const FirmLogoContainer = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;

export const RankingBadge = styled.div`
  background: linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%);
  border: 1px solid rgba(236, 72, 153, 0.2);
  padding: 2px 8px;
  border-radius: 99px;
  font-size: 0.7rem;
  font-weight: 700;
  color: white;
`;

export const PlatformCircle = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  overflow: hidden;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  
  img {
    width: 80%;
    height: 80%;
    object-fit: contain;
  }
`;

export const ActionLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: white;
  color: black;
  padding: 6px 16px;
  border-radius: 99px;
  font-size: 0.75rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.2s;

  &:hover {
    background: #f3f4f6;
    transform: scale(1.05);
  }

  @media (hover: none) and (pointer: coarse) {
    &:hover {
      background: white;
      transform: none;
    }
  }

`;

export const ComparisonMobileList = styled.div`
  display: none;
  margin-top: 20px;
  gap: 12px;

  @media (max-width: 768px) {
    display: grid;
  }
`;

export const ComparisonMobileCard = styled.div<{ $rankType?: 'gold' | 'silver' | 'bronze' | 'none' }>`
  position: relative;
  overflow: hidden;
  padding: 14px;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: ${props => {
    if (props.$rankType === 'gold') return 'linear-gradient(135deg, rgba(255, 186, 0, 0.14), rgba(255, 255, 255, 0.04))';
    if (props.$rankType === 'silver') return 'linear-gradient(135deg, rgba(191, 242, 242, 0.14), rgba(255, 255, 255, 0.04))';
    if (props.$rankType === 'bronze') return 'linear-gradient(135deg, rgba(242, 191, 166, 0.14), rgba(255, 255, 255, 0.04))';
    return 'rgba(255, 255, 255, 0.04)';
  }};
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.25);
`;

export const ComparisonMobileTopRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
`;

export const ComparisonMobileMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 12px;
`;

export const ComparisonMobileActions = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
`;


