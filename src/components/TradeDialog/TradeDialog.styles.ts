import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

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

export const DialogOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(2, 6, 23, 0.58);
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
  animation: ${fadeIn} 0.2s ease-out;
  pointer-events: auto;
  isolation: isolate;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  will-change: opacity, transform;

  @media (pointer: coarse), (max-width: 768px), (prefers-reduced-transparency: reduce) {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    background: rgba(2, 6, 23, 0.78);
  }

  @media (max-width: 768px) {
    align-items: center;
    padding: 12px 12px 24px;
  }
`;

export const Dialog = styled.div`
  position: relative;
  z-index: 10000;

  background:
    linear-gradient(
      135deg,
      rgba(24, 24, 27, 0.82),
      rgba(10, 10, 12, 0.58)
    );

  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: ${theme.radius.xl};
  padding: 40px;
  width: 100%;
  max-width: 520px;
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.55),
    0 0 0 1px rgba(255, 255, 255, 0.05) inset,
    0 1px 0 rgba(255, 255, 255, 0.08) inset;
  backdrop-filter: blur(30px) saturate(180%);
  -webkit-backdrop-filter: blur(30px) saturate(180%);
  animation: ${fadeIn} 0.3s ease-out;
  pointer-events: auto;
  overflow-x: hidden;
  overflow-y: auto;
  isolation: isolate;
  max-height: calc(var(--vh, 1vh) * 100 - 40px);
  -webkit-overflow-scrolling: touch;

  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    width: 0;
    height: 0;
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at top left, rgba(255, 255, 255, 0.12), transparent 38%),
      radial-gradient(circle at bottom right, rgba(56, 189, 248, 0.08), transparent 42%);
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.04), transparent 45%);
    pointer-events: none;
  }

  @media (max-width: 768px) {
    padding: 20px 20px 28px;
    max-width: 100%;
    max-height: calc(var(--vh, 1vh) * 100 - 24px);
    /* avoid dynamic viewport unit repaint issues on mobile */
    @media (pointer: coarse), (prefers-reduced-transparency: reduce) {
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      background: linear-gradient(135deg, rgba(24, 24, 27, 0.9), rgba(10, 10, 12, 0.86));
    }
  }
`;

export const DialogTitle = styled.h2`
  color: ${theme.colors.text.primary};
  margin: 0 0 24px 0;
  font-size: 1.5rem;
  font-weight: 700;
  text-align: left;
  letter-spacing: -0.02em;
`;

export const CloseIconButton = styled.button`
  position: absolute;
  top: 14px;
  right: 14px;
  width: 34px;
  height: 34px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: ${theme.colors.text.primary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 2;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(255, 255, 255, 0.24);
  }
`;

export const FormGroup = styled.div`
  margin-bottom: 20px;

  &:last-of-type {
    margin-bottom: 0;
  }
`;

export const NotesEditor = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const TemplateNameInput = styled.input`
  width: 100%;
  padding: 11px 12px;
  border-radius: ${theme.radius.md};
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.04);
  color: ${theme.colors.text.primary};
  font-size: 0.8rem;
  outline: none;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  &::placeholder {
    color: ${theme.colors.text.tertiary};
  }

  &:focus {
    border-color: rgba(255, 255, 255, 0.2);
    background: rgba(255, 255, 255, 0.06);
  }
`;

export const TemplateControls = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  align-items: center;

  @media (min-width: 640px) {
    /* on wider screens show preview/select in first column and actions on the right */
    grid-template-columns: 1fr auto;
    align-items: start;
  }
`;

export const TemplateStatus = styled.div`
  color: ${theme.colors.text.tertiary};
  font-size: 0.76rem;
  line-height: 1.4;
`;

export const TemplatePreview = styled.div`
  padding: 10px 12px;
  border-radius: ${theme.radius.md};
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(0, 0, 0, 0.16);
  color: ${theme.colors.text.secondary};
  font-size: 0.75rem;
  line-height: 1.5;
  max-height: 72px;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const TemplateSelect = styled.select`
  width: 100%;
  min-width: 0;
  padding: 11px 12px;
  border-radius: ${theme.radius.md};
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.04);
  color: ${theme.colors.text.primary};
  font-size: 0.8rem;
  outline: none;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  option {
    background: #0b0f14;
    color: white;
  }
`;

export const TemplateActions = styled.div`
  display: flex;
  gap: 8px;
  justify-self: end;

  @media (max-width: 640px) {
    justify-self: stretch;
    justify-content: flex-start;
  }
`;

export const Label = styled.label`
  display: block;
  color: ${theme.colors.text.secondary};
  margin-bottom: 12px;
  font-weight: 600;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

export const StatusToggle = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12px;
  margin-bottom: 28px;
`;

export const StatusButton = styled.button<{ $active: boolean }>`
  padding: 16px;
  border: 1px solid ${props => props.$active ? 'rgba(255,255,255,0.2)' : theme.colors.border};
  border-radius: ${theme.radius.md};
  background: ${props => props.$active ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.02)'};
  color: ${props => props.$active ? theme.colors.text.primary : theme.colors.text.secondary};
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
    background: ${props => props.$active ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.05)'};
    border-color: ${props => props.$active ? 'rgba(255,255,255,0.3)' : theme.colors.borderHover};
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 16px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: ${theme.radius.md};
  color: ${theme.colors.text.primary};
  font-size: 1rem;
  resize: vertical;
  min-height: 180px;
  transition: all 0.2s ease;
  font-family: inherit;
  line-height: 1.7;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  overflow-y: auto;
  overflow-wrap: anywhere;
  word-break: break-word;

  &:focus {
    outline: none;
    border-color: rgba(255, 255, 255, 0.22);
    background: rgba(255, 255, 255, 0.06);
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
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: ${theme.radius.md};
  color: ${theme.colors.text.secondary};
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;
  margin-bottom: 20px;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.18);
    color: ${theme.colors.text.primary};
  }
`;

export const DialogActions = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
`;

export const Button = styled.button`
  padding: 12px 20px;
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
  min-width: 120px;

  &.primary {
    background: ${theme.colors.primary};
    color: black;
    flex: 1;
    max-width: 240px;
    
    &:hover {
      background: #E4E4E7;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }

    &:active {
      transform: translateY(0);
    }
  }

  &.secondary {
    background: rgba(255, 255, 255, 0.06);
    color: ${theme.colors.text.secondary};
    border: 1px solid rgba(255, 255, 255, 0.1);
    flex: 1;
    max-width: 120px;
    
    &:hover {
      background: rgba(255, 255, 255, 0.10);
      color: ${theme.colors.text.primary};
      border-color: rgba(255, 255, 255, 0.16);
    }
  }
`;

export const TemplateButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 11px;
  border-radius: ${theme.radius.md};
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.05);
  color: ${theme.colors.text.primary};
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: rgba(255, 255, 255, 0.09);
    border-color: rgba(255, 255, 255, 0.18);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.45;
  }

  &.ghost {
    background: transparent;
    color: ${theme.colors.text.secondary};
  }
`;