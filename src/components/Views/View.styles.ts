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

export const PostCard = styled.div`
  background: rgba(18, 18, 18, 0.6);
  border-radius: ${theme.radius.xl};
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
  padding: 20px 24px;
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
  gap: 24px;
  padding: 24px;
  
  @media (max-width: 768px) {
    padding: 16px;
    gap: 16px;
  }
`;

export const ImageSection = styled.div`
  position: relative;
  border-radius: ${theme.radius.lg};
  overflow: hidden;
  cursor: pointer;
  border: 1px solid ${theme.colors.border};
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

export const NotesSection = styled.div<{ hasImage: boolean }>`
  margin-top: 8px;
  ${props => !props.hasImage && `
    margin-top: 0;
  `}
`;

export const NotesHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  color: ${theme.colors.text.tertiary};
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

export const NotesContent = styled.div`
  color: ${theme.colors.text.secondary};
  font-size: 1rem;
  line-height: 1.6;
  white-space: pre-wrap;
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
