import styled, { keyframes } from 'styled-components';

// --- Animations ---
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

// --- Theme Constants ---
const theme = {
  colors: {
    background: '#000000', // True Black
    surface: 'rgba(18, 18, 18, 0.6)', // Semi-transparent black for glassmorphism
    surfaceHighlight: 'rgba(30, 30, 30, 0.6)', // Semi-transparent highlight
    primary: '#FFFFFF', // White Accent
    secondary: '#A1A1AA', // Zinc 400
    success: '#22C55E', // Green 500
    danger: '#EF4444', // Red 500
    text: {
      primary: '#FFFFFF', // White
      secondary: '#A1A1AA', // Zinc 400
      tertiary: '#52525B', // Zinc 600
    },
    border: 'rgba(255, 255, 255, 0.08)', // Subtle white border for glass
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

export const AppContainer = styled.div`
  min-height: 100vh;
  background-color: ${theme.colors.background};
  background-image: 
    radial-gradient(circle at 15% 50%, rgba(76, 29, 149, 0.4), transparent 40%), 
    radial-gradient(circle at 85% 30%, rgba(56, 189, 248, 0.25), transparent 40%),
    radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.2), transparent 50%);
  padding: 40px 20px;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: ${theme.colors.text.primary};
  -webkit-font-smoothing: antialiased;
  display: flex;
  flex-direction: column;
  
  @media (max-width: 768px) {
    padding: 20px 16px;
  }
`;

export const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  width: 100%;
  flex: 1;
`;

export const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 50px;
  gap: 24px;
  flex-wrap: wrap;
  animation: ${fadeIn} 0.6s ease-out;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 20px;
    margin-bottom: 30px;
  }
`;

export const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(to right, #fff, #94a3b8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  letter-spacing: -0.03em;
  cursor: pointer;
  transition: opacity 0.2s ease;
  
  &:hover {
    opacity: 0.8;
  }
  
  @media (max-width: 768px) {
    text-align: center;
    font-size: 2rem;
  }
`;

export const ControlsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

export const ViewToggle = styled.div`
  display: flex;
  gap: 4px;
  background: ${theme.colors.surface};
  padding: 4px;
  border-radius: ${theme.radius.md};
  border: 1px solid ${theme.colors.border};
  ${theme.blur}
`;

export const ToggleButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: none;
  border-radius: ${theme.radius.sm};
  background: ${props => props.active ? 'rgba(255, 255, 255, 0.1)' : 'transparent'};
  color: ${props => props.active ? theme.colors.text.primary : theme.colors.text.secondary};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.9rem;
  
  &:hover {
    color: ${theme.colors.text.primary};
    background: ${props => props.active ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.05)'};
  }
`;

export const AddJournalButton = styled.button`
  padding: 12px 24px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: ${theme.radius.md};
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: rgba(255, 255, 255, 0.1);
  color: white;
  backdrop-filter: blur(4px);
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-1px);
    box-shadow: 0 0 15px rgba(255, 255, 255, 0.1);
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const DialogOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 20px;
  animation: ${fadeIn} 0.2s ease-out;
`;

export const Dialog = styled.div`
  background: rgba(18, 18, 18, 0.85);
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.xl};
  padding: 40px;
  width: 100%;
  max-width: 520px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  ${theme.blur}
  animation: ${fadeIn} 0.3s ease-out;

  @media (max-width: 768px) {
    padding: 24px;
    max-width: 90%;
  }
`;

export const DialogTitle = styled.h2`
  color: ${theme.colors.text.primary};
  margin: 0 0 32px 0;
  font-size: 1.75rem;
  font-weight: 700;
  text-align: center;
  letter-spacing: -0.02em;
`;

export const FormGroup = styled.div`
  margin-bottom: 24px;
`;

export const Label = styled.label`
  display: block;
  color: ${theme.colors.text.secondary};
  margin-bottom: 10px;
  font-weight: 500;
  font-size: 0.9rem;
`;

export const StatusToggle = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12px;
  margin-bottom: 32px;
`;

export const StatusButton = styled.button`
  padding: 16px;
  border: 1px solid ${props => props.active ? 'rgba(255,255,255,0.2)' : theme.colors.border};
  border-radius: ${theme.radius.md};
  background: ${props => props.active ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.02)'};
  color: ${props => props.active ? theme.colors.text.primary : theme.colors.text.secondary};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.9rem;
  ${theme.blur}

  &:hover {
    background: ${props => props.active ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.05)'};
    border-color: ${props => props.active ? 'rgba(255,255,255,0.3)' : theme.colors.borderHover};
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 16px;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.md};
  color: ${theme.colors.text.primary};
  font-size: 1rem;
  resize: vertical;
  min-height: 120px;
  transition: all 0.2s ease;
  font-family: inherit;
  line-height: 1.6;

  &:focus {
    outline: none;
    border-color: rgba(255, 255, 255, 0.3);
    background: rgba(0, 0, 0, 0.5);
  }

  &::placeholder {
    color: ${theme.colors.text.tertiary};
  }
`;

export const ImagePreview = styled.div`
  width: 100%;
  max-height: 300px;
  background: rgba(0, 0, 0, 0.3);
  border: 1px dashed ${theme.colors.border};
  border-radius: ${theme.radius.md};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.text.tertiary};
  margin-bottom: 20px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    border-color: ${theme.colors.text.secondary};
    background: rgba(255, 255, 255, 0.05);
  }
`;

export const PreviewImage = styled.img`
  width: 100%;
  height: auto;
  max-height: 300px;
  object-fit: contain;
`;

export const FileInput = styled.input`
  display: none;
`;

export const UploadButton = styled.label`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.md};
  color: ${theme.colors.text.secondary};
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;
  margin-bottom: 20px;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    border-color: ${theme.colors.text.secondary};
    color: ${theme.colors.text.primary};
  }
`;

export const DialogActions = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 32px;
`;

export const Button = styled.button`
  padding: 14px;
  border: none;
  border-radius: ${theme.radius.md};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.95rem;

  &.primary {
    background: ${theme.colors.primary};
    color: black;
    
    &:hover {
      background: #E4E4E7;
      transform: translateY(-1px);
    }
  }

  &.secondary {
    background: transparent;
    color: ${theme.colors.text.secondary};
    border: 1px solid ${theme.colors.border};
    
    &:hover {
      background: rgba(255, 255, 255, 0.05);
      color: ${theme.colors.text.primary};
    }
  }
`;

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

export const BubbleWrapper = styled.div`
  position: relative;
  display: inline-block;
`;

export const Bubble = styled.div`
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
    
    &::after {
      opacity: 1;
    }
  }

  /* Subtle gradient glow border effect */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: ${theme.radius.xl};
    padding: 1px;
    background: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0));
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    opacity: 0.5;
    transition: opacity 0.3s ease;
    pointer-events: none;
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

export const StatusIndicator = styled.div`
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
  
  .zoom-hint {
    background: rgba(255, 255, 255, 0.9);
    color: black;
    padding: 8px 16px;
    border-radius: 20px;
    font-weight: 600;
    font-size: 0.85rem;
    transform: scale(0.95);
    transition: transform 0.2s ease;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  
  ${ImageSection}:hover & .zoom-hint {
    transform: scale(1);
  }
`;

export const NotesSection = styled.div`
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

export const TooltipContainer = styled.div.attrs(props => ({
  style: {
    left: `${props.x}px`,
    top: `${props.y}px`,
  }
}))`
  position: fixed;
  z-index: 1000;
  pointer-events: ${props => props.visible ? 'auto' : 'none'};
  transform: translate(-50%, 0);
  margin-top: 16px;
  transition: all 0.2s ease;
  filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.4));
`;

export const Tooltip = styled.div`
  background: rgba(18, 18, 18, 0.9);
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radius.lg};
  padding: 24px;
  width: 340px;
  opacity: ${props => props.visible ? 1 : 0};
  transform: ${props => props.visible ? 'translateY(0)' : 'translateY(-8px)'};
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  ${theme.blur}
  
  &::after {
    content: '';
    position: absolute;
    top: -6px;
    left: 50%;
    transform: translateX(-50%) rotate(45deg);
    width: 12px;
    height: 12px;
    background: rgba(18, 18, 18, 0.9);
    border-left: 1px solid ${theme.colors.border};
    border-top: 1px solid ${theme.colors.border};
  }
`;

export const TooltipImageContainer = styled.div`
  position: relative;
  border-radius: ${theme.radius.md};
  overflow: hidden;
  margin-bottom: 16px;
  cursor: pointer;
  border: 1px solid ${theme.colors.border};
`;

export const TooltipImage = styled.img`
  width: 100%;
  height: auto;
  max-height: 180px;
  object-fit: cover;
  display: block;
`;

export const TooltipImageOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s;
  backdrop-filter: blur(2px);
  
  ${TooltipImageContainer}:hover & {
    opacity: 1;
  }
`;

export const TooltipImageHint = styled.div`
  color: black;
  font-size: 0.8rem;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.9);
  padding: 4px 12px;
  border-radius: 12px;
`;

export const TradeNotes = styled.div`
  color: ${theme.colors.text.secondary};
  font-size: 0.9rem;
  line-height: 1.5;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding-top: 12px;
  border-top: 1px solid ${theme.colors.border};
  margin-top: 12px;
`;

export const NotesIcon = styled.div`
  color: ${theme.colors.text.tertiary};
  display: flex;
  align-items: center;
  margin-top: 2px;
`;

export const TooltipDeleteButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: rgba(255, 255, 255, 0.05);
  color: ${theme.colors.text.tertiary};
  border: 1px solid ${theme.colors.border};
  width: 28px;
  height: 28px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background: rgba(239, 68, 68, 0.1);
    color: ${theme.colors.danger};
    border-color: ${theme.colors.danger};
  }
`;

export const TooltipStatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  margin-bottom: 12px;
  border: 1px solid transparent;
  
  background: ${props =>
    props.status === 'win' ? 'rgba(34, 197, 94, 0.1)' :
      props.status === 'loss' ? 'rgba(239, 68, 68, 0.1)' :
        'rgba(255, 255, 255, 0.05)'};
    
  color: ${props =>
    props.status === 'win' ? theme.colors.success :
      props.status === 'loss' ? theme.colors.danger :
        theme.colors.text.primary};
    
  border-color: ${props =>
    props.status === 'win' ? 'rgba(34, 197, 94, 0.2)' :
      props.status === 'loss' ? 'rgba(239, 68, 68, 0.2)' :
        'rgba(255, 255, 255, 0.1)'};
`;

export const StatusDot = styled.div`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
`;

export const FullScreenOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.95);
  backdrop-filter: blur(20px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3000;
  padding: 40px;
  animation: ${fadeIn} 0.3s cubic-bezier(0.4, 0, 0.2, 1);
`;

export const FullScreenImage = styled.img`
  max-width: 90%;
  max-height: 90%;
  border-radius: ${theme.radius.lg};
  box-shadow: 0 0 50px rgba(0, 0, 0, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
  object-fit: contain;
  transform: scale(0.98);
  animation: ${fadeIn} 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  
  @keyframes zoomIn {
    to { transform: scale(1); opacity: 1; }
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 30px;
  right: 30px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.1);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  z-index: 3001;
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: rotate(90deg);
    border-color: rgba(255, 255, 255, 0.3);
    box-shadow: 0 0 20px rgba(255, 255, 255, 0.1);
  }
`;

export const FooterContainer = styled.footer`
  margin-top: 20px;
  padding: 16px;
  // border-top: 1px solid ${theme.colors.border};
  text-align: center;
  color: ${theme.colors.text.tertiary};
  background: linear-gradient(to bottom, transparent, rgba(0, 0, 0, 0.4));
`;

export const FooterText = styled.p`
  font-size: 0.9rem;
  margin-bottom: 12px;
  font-weight: 500;
`;

export const FooterQuote = styled.p`
  font-style: italic;
  font-size: 0.85rem;
  opacity: 0.7;
  font-family: 'JetBrains Mono', monospace;
  color: ${theme.colors.text.secondary};
`;
