import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const theme = {
  colors: {
    background: '#000000',
    surface: 'rgba(255,255,255,0.04)',
    surfaceHover: 'rgba(255,255,255,0.08)',
    primary: '#FFFFFF',
    secondary: '#A1A1AA',
    border: 'rgba(255,255,255,0.06)',
  },
  radius: {
    sm: '10px',
    md: '14px',
    lg: '18px',
    xl: '24px',
  },
};

export const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 20px;
  margin-bottom: 34px;

  animation: ${fadeIn} 0.5s ease;

  @media (max-width: 768px) {
    gap: 10px;
    margin-bottom: 20px;
  }
`;

export const Title = styled.h1`
  margin: 0;

  font-size: 2.2rem;
  font-weight: 800;
  letter-spacing: -0.04em;

  background: linear-gradient(
    135deg,
    #ffffff 0%,
    #cbd5e1 45%,
    #94a3b8 100%
  );

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;

  transition: all 0.25s ease;

  &:hover {
    opacity: 0.85;
    transform: translateY(-1px);
  }

  

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

export const FXText = styled.span`
  background: linear-gradient(
    135deg,
    #8c00ff 0%,
    #b235ff 50%,
    #5100ff 100%
  );

  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

export const ControlsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  @media (max-width: 768px) {
    gap: 6px;
  }
`;

export const ViewToggle = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  padding: 4px;

  background: rgba(255,255,255,0.035);

  border-radius: ${theme.radius.lg};

  backdrop-filter: blur(12px);

  @media (pointer: coarse), (prefers-reduced-transparency: reduce) {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }

  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.03);
`;

export const ToggleButton = styled.button<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;

  padding: 10px 16px;

  border: none;
  border-radius: ${theme.radius.md};

  background:
    ${props =>
    props.$active
      ? 'rgba(255,255,255,0.08)'
      : 'transparent'};

  color:
    ${props =>
    props.$active
      ? '#ffffff'
      : '#a1a1aa'};

  font-size: 0.88rem;
  font-weight: 600;

  cursor: pointer;

  transition: all 0.22s ease;

  &:hover {
    background: rgba(255,255,255,0.06);
    color: white;
  }

  @media (max-width: 768px) {
    padding: 8px 10px;
    gap: 0;

    span {
      display: none;
    }
  }
`;

export const AddJournalButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  padding: 10px 16px;

  border: none;
  border-radius: ${theme.radius.lg};

  background:
    linear-gradient(
      135deg,
      rgba(255,255,255,0.12),
      rgba(255,255,255,0.07)
    );

  color: white;

  font-size: 0.9rem;
  font-weight: 600;

  cursor: pointer;

  backdrop-filter: blur(10px);

  @media (pointer: coarse), (prefers-reduced-transparency: reduce) {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }

  transition: all 0.25s ease;

  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.08);

  &:hover {
    transform: translateY(-1px);

    background:
      linear-gradient(
        135deg,
        rgba(255,255,255,0.16),
        rgba(255,255,255,0.1)
      );

    box-shadow:
      0 8px 24px rgba(255,255,255,0.06);
  }

  &:active {
    transform: scale(0.98);
  }

  @media (max-width: 768px) {
    padding: 9px 12px;

    span {
      display: none;
    }
  }
`;

export const SettingsButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 44px;
  height: 44px;

  border: none;
  border-radius: ${theme.radius.lg};

  background: rgba(255,255,255,0.04);

  color: ${theme.colors.secondary};

  cursor: pointer;

  backdrop-filter: blur(10px);

  @media (pointer: coarse), (prefers-reduced-transparency: reduce) {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }

  transition: all 0.22s ease;

  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.03);

  &:hover {
    background: rgba(255,255,255,0.08);
    color: white;

    transform: rotate(8deg);
  }

  &:active {
    transform: scale(0.96);
  }

  @media (max-width: 768px) {
    width: 40px;
    height: 40px;
  }
`;