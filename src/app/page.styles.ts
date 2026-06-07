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
  min-height: calc(var(--vh, 1vh) * 100);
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
        background:
          radial-gradient(circle at top left, #312e81 0%, transparent 30%),
          radial-gradient(circle at top right, #7e22ce 0%, transparent 35%),
          radial-gradient(circle at bottom center, #0ea5e9 0%, transparent 40%),
          linear-gradient(135deg, #020617 0%, #050816 40%, #020617 100%);

        position: relative;
        overflow: hidden;
        isolation: isolate;

        &:before {
          content: '';
          position: absolute;
          inset: -200px;

          background:
            repeating-radial-gradient(
              circle at center,
              rgba(255,255,255,0.04) 0px,
              rgba(255,255,255,0.04) 1px,
              transparent 2px,
              transparent 28px
            );

          opacity: 0.6;
          animation: auroraParticles 25s linear infinite;
          transform: rotate(8deg);

          /* FIX */
          pointer-events: none;
          z-index: 0;
        }

        &:after {
          content: '';
          position: absolute;
          inset: 0;

          background:
            linear-gradient(
              120deg,
              transparent 0%,
              rgba(255,255,255,0.05) 45%,
              transparent 100%
            );

          mix-blend-mode: screen;
          animation: auroraShine 8s ease-in-out infinite alternate;

          /* FIX */
          pointer-events: none;
          z-index: 0;
        }

        /* FIX */
        > * {
          position: relative;
          z-index: 1;
        }

        box-shadow:
          inset 0 0 180px rgba(59,130,246,0.08),
          inset 0 0 120px rgba(168,85,247,0.06);

        @keyframes auroraParticles {
          0% {
            transform: translateX(0px) translateY(0px) rotate(8deg);
          }
          100% {
            transform: translateX(120px) translateY(60px) rotate(12deg);
          }
        }

        @keyframes auroraShine {
          0% {
            opacity: 0.2;
            transform: translateX(-10%);
          }
          100% {
            opacity: 0.7;
            transform: translateX(10%);
          }
        }
      `;

      case 'cyber':
        return `
        background:
          radial-gradient(circle at center, rgba(0,255,255,0.08), transparent 60%),
          linear-gradient(180deg, #020202 0%, #050505 100%);

        position: relative;
        overflow: hidden;
        isolation: isolate;

        border: 1px solid rgba(255,255,255,0.04);

        &:before {
          content: '';
          position: absolute;
          inset: 0;

          background-image:
            linear-gradient(rgba(0,255,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,255,0.04) 1px, transparent 1px);

          background-size: 40px 40px;

          mask-image:
            radial-gradient(circle at center, black 40%, transparent 100%);

          animation: cyberGrid 20s linear infinite;

          pointer-events: none;
          z-index: 0;
        }

        &:after {
          content: '';
          position: absolute;
          inset: 0;

          background:
            linear-gradient(
              180deg,
              transparent,
              rgba(0,255,255,0.08),
              transparent
            );

          animation: cyberScan 5s linear infinite;

          pointer-events: none;
          z-index: 0;
        }

        > * {
          position: relative;
          z-index: 1;
        }

        box-shadow:
          inset 0 0 100px rgba(0,255,255,0.05),
          0 0 60px rgba(0,255,255,0.03);

        @keyframes cyberGrid {
          0% {
            transform: translateY(0px);
          }
          100% {
            transform: translateY(40px);
          }
        }

        @keyframes cyberScan {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100%);
          }
        }
      `;

      case 'gold':
        return `
        background:
          radial-gradient(circle at top left, rgba(255,215,0,0.12), transparent 30%),
          radial-gradient(circle at bottom right, rgba(255,140,0,0.10), transparent 40%),
          linear-gradient(135deg, #050505 0%, #0b0b0b 100%);

        position: relative;
        overflow: hidden;
        isolation: isolate;

        &:before {
          content: '';
          position: absolute;
          inset: 0;

          background:
            repeating-linear-gradient(
              -45deg,
              rgba(255,215,0,0.025) 0px,
              rgba(255,215,0,0.025) 2px,
              transparent 2px,
              transparent 16px
            );

          opacity: 0.8;

          pointer-events: none;
          z-index: 0;
        }

        &:after {
          content: '';
          position: absolute;
          inset: 0;

          background:
            linear-gradient(
              120deg,
              transparent 0%,
              rgba(255,255,255,0.05) 50%,
              transparent 100%
            );

          animation: goldShine 6s ease-in-out infinite alternate;

          pointer-events: none;
          z-index: 0;
        }

        > * {
          position: relative;
          z-index: 1;
        }

        box-shadow:
          inset 0 0 140px rgba(255,215,0,0.05);

        @keyframes goldShine {
          0% {
            transform: translateX(-10%);
            opacity: 0.2;
          }
          100% {
            transform: translateX(10%);
            opacity: 0.6;
          }
        }
      `;

      case 'ocean':
        return `
    background:
      linear-gradient(
        160deg,
        #020b14 0%,
        #031926 45%,
        #02111f 100%
      );

    position: relative;
    overflow: hidden;
    isolation: isolate;

    &:before {
      content: '';
      position: absolute;
      inset: -25%;

      background:
        repeating-radial-gradient(
          ellipse at center,
          rgba(255,255,255,0.03) 0px,
          rgba(255,255,255,0.03) 2px,
          transparent 4px,
          transparent 30px
        );

      opacity: 0.45;
      filter: blur(1px);

      transform: rotate(-18deg) scale(1.3);

      animation: oceanWave 20s linear infinite;

      pointer-events: none;
      z-index: 0;
    }

    &:after {
      content: '';
      position: absolute;
      inset: 0;

      background:
        radial-gradient(circle at 18% 24%, rgba(0,180,216,0.14), transparent 26%),
        radial-gradient(circle at 78% 72%, rgba(14,165,233,0.12), transparent 32%),
        radial-gradient(circle at 52% 48%, rgba(255,255,255,0.025), transparent 40%);

      mix-blend-mode: screen;

      pointer-events: none;
      z-index: 0;
    }

    > * {
      position: relative;
      z-index: 1;
    }

    box-shadow:
      inset 0 0 180px rgba(0,180,216,0.04);

    @keyframes oceanWave {
      0% {
        transform:
          rotate(-18deg)
          translateX(0px)
          translateY(0px)
          scale(1.3);
      }

      100% {
        transform:
          rotate(-12deg)
          translateX(70px)
          translateY(35px)
          scale(1.4);
      }
    }
  `;
      case 'obsidian':
      default:
        return `
    background:
      linear-gradient(
        135deg,
        #020617 0%,
        #0f172a 35%,
        #111827 65%,
        #020617 100%
      );

    position: relative;
    overflow: hidden;
    isolation: isolate;

    &:before {
      content: '';
      position: absolute;
      inset: -20%;

      background:
        repeating-radial-gradient(
          ellipse at center,
          rgba(255,255,255,0.035) 0px,
          rgba(255,255,255,0.035) 2px,
          transparent 4px,
          transparent 32px
        );

      opacity: 0.45;
      filter: blur(1px);

      transform: rotate(-12deg) scale(1.2);

      animation: waveDrift 18s linear infinite;

      pointer-events: none;
      z-index: 0;
    }

    &:after {
      content: '';
      position: absolute;
      inset: 0;

      background:
        radial-gradient(circle at 20% 30%, rgba(59,130,246,0.12), transparent 30%),
        radial-gradient(circle at 80% 70%, rgba(168,85,247,0.12), transparent 35%),
        radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03), transparent 40%);

      mix-blend-mode: screen;

      pointer-events: none;
      z-index: 0;
    }

    > * {
      position: relative;
      z-index: 1;
    }

    box-shadow:
      inset 0 0 160px rgba(255,255,255,0.02);

    @keyframes waveDrift {
      0% {
        transform: rotate(-12deg) translateX(0px) translateY(0px) scale(1.2);
      }

      100% {
        transform: rotate(-8deg) translateX(60px) translateY(30px) scale(1.3);
      }
    }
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
  padding: 12px;
  animation: ${fadeIn} 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  @media (min-width: 1024px) {
    padding: 24px 32px;
  }
`;

export const FullScreenImage = styled.img`
  width: auto;
  height: auto;
  max-width: 98vw;
  max-height: 98vh;
  border-radius: 8px;
  box-shadow: 0 0 60px rgba(0, 0, 0, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.08);
  object-fit: contain;
  transform: scale(1);
  animation: ${fadeIn} 0.35s cubic-bezier(0.4, 0, 0.2, 1) forwards;

  @media (min-width: 1200px) {
    border-radius: ${theme.radius.lg};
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
  }
`;

export const DragOverlay = styled.div<{ $active: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(2, 6, 23, 0.75);
  backdrop-filter: blur(12px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  opacity: ${props => props.$active ? 1 : 0};
  pointer-events: ${props => props.$active ? 'auto' : 'none'};
  transition: opacity 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  padding: 24px;
`;

export const DragOverlayContent = styled.div`
  border: 2.5px dashed rgba(255, 255, 255, 0.2);
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.02);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 40px;
  max-width: 500px;
  width: 100%;
  text-align: center;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
  animation: ${fadeIn} 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  color: #ffffff;
`;

export const DragOverlayTitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  margin-top: 20px;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #ffffff 0%, #a1a1aa 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

export const DragOverlayDescription = styled.p`
  font-size: 15px;
  color: #a1a1aa;
  line-height: 1.5;
  margin: 0;
`;
