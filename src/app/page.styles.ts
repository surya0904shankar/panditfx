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

export const AppContainer = styled.div<{ $currentTheme?: string }>`
  min-height: 100vh;
  padding: 40px 20px;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: ${theme.colors.text.primary};
  -webkit-font-smoothing: antialiased;
  display: flex;
  flex-direction: column;
  transition: background 0.5s ease;

  ${props => {
    switch (props.$currentTheme) {
      case 'aurora':
        return `
          background: #000212;
          background-image: 
            radial-gradient(at 0% 0%, rgba(79, 70, 229, 0.4) 0px, transparent 50%),
            radial-gradient(at 100% 0%, rgba(192, 38, 211, 0.3) 0px, transparent 50%),
            radial-gradient(at 100% 100%, rgba(37, 99, 235, 0.3) 0px, transparent 50%),
            radial-gradient(at 0% 100%, rgba(124, 58, 237, 0.4) 0px, transparent 50%),
            radial-gradient(at 50% 50%, rgba(15, 23, 42, 1) 0px, transparent 80%);
          position: relative;
          &:before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: url("https://www.transparenttextures.com/patterns/stardust.png");
            opacity: 0.1;
            pointer-events: none;
          }
        `;
      case 'cyber':
        return `
          background: #020202;
          background-image: 
            radial-gradient(at 80% 20%, rgba(6, 182, 212, 0.15) 0px, transparent 40%),
            radial-gradient(at 20% 80%, rgba(236, 72, 153, 0.15) 0px, transparent 40%);
          border: 1px solid rgba(255, 255, 255, 0.05);
        `;
      case 'gold':
        return `
          background: #0a0a0a;
          background-image: 
            radial-gradient(at 0% 0%, rgba(212, 163, 115, 0.1) 0px, transparent 50%),
            radial-gradient(at 100% 100%, rgba(165, 124, 0, 0.1) 0px, transparent 50%);
        `;
      case 'ocean':
        return `
          background: #000b18;
          background-image: 
            radial-gradient(at 50% 0%, rgba(0, 180, 216, 0.2) 0px, transparent 50%),
            radial-gradient(at 100% 100%, rgba(2, 62, 138, 0.3) 0px, transparent 50%);
        `;
      case 'obsidian':
      default:
        return `
          background-color: #000000;
          background-image: 
            radial-gradient(circle at 2px 2px, rgba(255, 255, 255, 0.05) 1px, transparent 0);
          background-size: 32px 32px;
        `;
    }
  }}
  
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
  transform: scale(1);
  animation: ${fadeIn} 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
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
  }
`;
