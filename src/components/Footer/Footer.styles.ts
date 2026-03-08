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

export const FooterContainer = styled.footer`
  margin-top: 60px;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  width: 100%;
  text-align: center;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100px;
    height: 1px;
    background: linear-gradient(to right, transparent, ${theme.colors.border}, transparent);
  }
`;

export const FooterContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
`;

export const FooterText = styled.p`
  font-size: 0.85rem;
  font-weight: 500;
  color: ${theme.colors.text.secondary};
  letter-spacing: 0.05em;
  text-transform: uppercase;
`;

export const FooterQuote = styled.p`
  font-style: italic;
  font-size: 0.85rem;
  color: ${theme.colors.text.tertiary};
  max-width: 400px;
  line-height: 1.6;
  font-family: 'JetBrains Mono', monospace;
  position: relative;
  padding: 0 20px;

  &::before, &::after {
    content: '"';
    font-size: 1.2rem;
    color: ${theme.colors.borderHover};
    position: absolute;
  }
  
  &::before {
    left: 0;
    top: -5px;
  }
  
  &::after {
    right: 0;
    bottom: -15px;
  }
`;
