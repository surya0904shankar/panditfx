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
};

export const FooterContainer = styled.footer`
  position: relative;
  isolation: isolate;
  z-index: 1;

  margin-top: 80px;
  padding: 48px 20px 32px;

  width: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;

  text-align: center;

  /* Prevent interaction behind dialog */
  user-select: none;

  &::before {
    content: '';
    position: absolute;

    top: 0;
    left: 50%;
    transform: translateX(-50%);

    width: 140px;
    height: 1px;

    background: linear-gradient(
      to right,
      transparent,
      rgba(255, 255, 255, 0.12),
      transparent
    );
  }

  @media (max-width: 768px) {
    margin-top: 60px;
    padding: 36px 16px 24px;
  }
`;

export const FooterContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;

  max-width: 500px;
`;

export const FooterText = styled.p`
  margin: 0;

  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;

  color: rgba(255, 255, 255, 0.58);

  @media (max-width: 768px) {
    font-size: 0.72rem;
    letter-spacing: 0.1em;
  }
`;

export const FooterQuote = styled.p`
  position: relative;

  margin: 0;
  padding: 0 22px;

  max-width: 420px;

  color: rgba(255, 255, 255, 0.34);

  font-size: 0.88rem;
  line-height: 1.8;
  font-style: italic;
  font-weight: 500;

  font-family: 'JetBrains Mono', monospace;

  &::before,
  &::after {
    position: absolute;

    color: rgba(255, 255, 255, 0.12);

    font-size: 1.4rem;
    font-weight: 700;
  }

  &::before {
    content: '"';
    left: 0;
    top: -6px;
  }

  &::after {
    content: '"';
    right: 0;
    bottom: -14px;
  }

  @media (max-width: 768px) {
    font-size: 0.8rem;
    line-height: 1.7;
    padding: 0 18px;
  }
`;