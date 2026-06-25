import styled, { keyframes, css } from 'styled-components';

/* ─────────────────────────── Keyframes ─────────────────────────── */

export const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50%       { transform: scale(1.12); opacity: 0.85; }
`;

export const glow = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0), 0 0 24px rgba(239, 68, 68, 0.25); }
  50%       { box-shadow: 0 0 0 12px rgba(239, 68, 68, 0), 0 0 40px rgba(239, 68, 68, 0.50); }
`;

export const ripple = keyframes`
  0%   { transform: scale(1); opacity: 0.5; }
  100% { transform: scale(2.2); opacity: 0; }
`;

export const barDance = keyframes`
  0%, 100% { transform: scaleY(0.3); }
  50%       { transform: scaleY(1); }
`;

export const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
`;

export const dot = keyframes`
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.3; }
`;

/* ─────────────────────────── Card ─────────────────────────── */

export const VoiceCard = styled.div`
  background: linear-gradient(
    135deg,
    rgba(18, 18, 22, 0.85),
    rgba(10, 10, 14, 0.72)
  );
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 24px;
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  animation: ${fadeUp} 0.3s ease-out;

  /* ===== ADD THESE FOR MOBILE SCROLLING ===== */
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-y;
  max-height: 100vh;
  /* ========================================= */

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at top right, rgba(139, 92, 246, 0.06), transparent 55%);
    pointer-events: none;
  }

  /* ===== ADD THIS FOR CHILDREN ===== */
  & > * {
    touch-action: pan-y;
  }

  /* Allow interactive elements to handle their own touches */
  button, input[type="range"], label {
    touch-action: manipulation;
  }

  input[type="range"] {
    touch-action: none;
  }
  /* ================================ */

  @media (max-width: 480px) {
    padding: 16px;
    max-height: 80vh;
  }
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 20px;
`;

export const CardTitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const CardTitle = styled.h3`
  margin: 0;
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #a1a1aa;
`;

export const CardSubtitle = styled.p`
  margin: 0;
  font-size: 0.78rem;
  color: #52525b;
  line-height: 1.4;
`;

export const StatusBadge = styled.div<{ $recording?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  background: ${({ $recording }) =>
    $recording ? 'rgba(239,68,68,0.15)' : 'rgba(34,197,94,0.12)'};
  border: 1px solid ${({ $recording }) =>
    $recording ? 'rgba(239,68,68,0.3)' : 'rgba(34,197,94,0.25)'};
  color: ${({ $recording }) => ($recording ? '#ef4444' : '#22c55e')};
`;

export const RecordingDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ef4444;
  animation: ${dot} 1s ease-in-out infinite;
`;

/* ─────────────────────────── Center content ─────────────────────────── */

export const CenterArea = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  touch-action: pan-y; /* Add this */
`;

/* ─────────────────────────── Mic Button ─────────────────────────── */

export const MicRippleWrap = styled.div`
  position: relative;
  width: 88px;
  height: 88px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const RippleRing = styled.div<{ $delay?: string }>`
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid rgba(239, 68, 68, 0.45);
  animation: ${ripple} 1.8s ease-out infinite;
  animation-delay: ${({ $delay }) => $delay || '0s'};
`;

export const MicButton = styled.button<{ $recording?: boolean; $disabled?: boolean }>`
  position: relative;
  z-index: 2;
  width: 88px;
  height: 88px;
  border-radius: 50%;
  border: none;
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
  opacity: ${({ $disabled }) => ($disabled ? 0.45 : 1)};

  background: ${({ $recording }) =>
    $recording
      ? 'linear-gradient(135deg, #dc2626, #991b1b)'
      : 'linear-gradient(135deg, rgba(139,92,246,0.25), rgba(99,102,241,0.18))'};

  border: 2px solid ${({ $recording }) =>
    $recording ? 'rgba(239,68,68,0.55)' : 'rgba(139,92,246,0.35)'};

  box-shadow: ${({ $recording }) =>
    $recording
      ? '0 0 32px rgba(239,68,68,0.35), inset 0 1px 0 rgba(255,255,255,0.08)'
      : '0 0 24px rgba(139,92,246,0.2), inset 0 1px 0 rgba(255,255,255,0.08)'};

  ${({ $recording }) =>
    $recording &&
    css`
      animation: ${pulse} 1.4s ease-in-out infinite, ${glow} 1.4s ease-in-out infinite;
    `}

  &:hover:not(:disabled) {
    transform: scale(1.05);
    ${({ $recording }) =>
    !$recording &&
    css`
        border-color: rgba(139, 92, 246, 0.55);
        box-shadow: 0 0 36px rgba(139, 92, 246, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.1);
      `}
  }

  &:active:not(:disabled) {
    transform: scale(0.97);
  }
`;

export const IdleHint = styled.p`
  margin: 0;
  font-size: 0.78rem;
  color: #52525b;
  text-align: center;
  letter-spacing: 0.01em;
`;

/* ─────────────────────────── Timer ─────────────────────────── */

export const TimerDisplay = styled.div`
  font-size: 2rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #ffffff;
  letter-spacing: 0.04em;
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  animation: ${fadeUp} 0.25s ease-out;
`;

/* ─────────────────────────── Waveform ─────────────────────────── */

export const WaveformWrap = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 36px;
  animation: ${fadeUp} 0.3s ease-out;
`;

export const WaveBar = styled.div<{ $delay: string; $height: string }>`
  width: 3px;
  height: ${({ $height }) => $height};
  border-radius: 2px;
  background: linear-gradient(to top, rgba(239, 68, 68, 0.5), #ef4444);
  transform-origin: bottom;
  animation: ${barDance} 0.8s ease-in-out infinite;
  animation-delay: ${({ $delay }) => $delay};
`;

/* ─────────────────────────── Stop Button ─────────────────────────── */

export const StopButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 22px;
  border-radius: 10px;
  border: 1px solid rgba(239, 68, 68, 0.35);
  background: rgba(239, 68, 68, 0.12);
  color: #ef4444;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  letter-spacing: 0.02em;

  &:hover {
    background: rgba(239, 68, 68, 0.2);
    border-color: rgba(239, 68, 68, 0.55);
  }

  &:active {
    transform: scale(0.97);
  }
`;

/* ─────────────────────────── Playback / Recorded ─────────────────────────── */

export const PlaybackSection = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 14px;
  animation: ${fadeUp} 0.3s ease-out;
`;

export const AudioPlayerRow = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 14px 16px;

  @media (max-width: 480px) {
    gap: 10px;
    padding: 12px;
  }
`;

export const PlayPauseButton = styled.button<{ $playing?: boolean }>`
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid ${({ $playing }) => ($playing ? 'rgba(139,92,246,0.45)' : 'rgba(255,255,255,0.15)')};
  background: ${({ $playing }) =>
    $playing
      ? 'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(99,102,241,0.2))'
      : 'rgba(255,255,255,0.06)'};
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: ${({ $playing }) =>
    $playing ? '0 0 18px rgba(139,92,246,0.25)' : 'none'};

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.25);
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const ProgressWrap = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const ProgressBar = styled.input`
  width: 100%;
  height: 24px;
  border-radius: 2px;
  appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  background: linear-gradient(
    to right,
    rgba(139, 92, 246, 0.7) var(--val, 0%),
    rgba(255, 255, 255, 0.1) var(--val, 0%)
  );
  background-size: 100% 4px;
  background-repeat: no-repeat;
  background-position: center;
  cursor: pointer;
  outline: none;
  touch-action: none;
  -webkit-tap-highlight-color: transparent;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #8b5cf6;
    cursor: pointer;
    transition: transform 0.15s ease;
    box-shadow: 0 0 8px rgba(139, 92, 246, 0.5);
  }

  &::-webkit-slider-thumb:hover {
    transform: scale(1.3);
  }

  &::-moz-range-thumb {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #8b5cf6;
    border: none;
    cursor: pointer;
  }
`;

export const TimeMeta = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.7rem;
  color: #52525b;
  font-variant-numeric: tabular-nums;
`;

/* ─────────────────────────── Recorded action bar ─────────────────────────── */

export const RecordedActions = styled.div`
  display: flex;
  gap: 10px;

  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

export const ActionButton = styled.button<{ $variant?: 'danger' | 'ghost' | 'primary' }>`
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 10px 16px;
  border-radius: 10px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  letter-spacing: 0.02em;

  ${({ $variant }) => {
    if ($variant === 'danger') return css`
      background: rgba(239, 68, 68, 0.08);
      border: 1px solid rgba(239, 68, 68, 0.25);
      color: #ef4444;
      &:hover { background: rgba(239,68,68,0.16); border-color: rgba(239,68,68,0.45); }
    `;
    if ($variant === 'primary') return css`
      background: rgba(139, 92, 246, 0.15);
      border: 1px solid rgba(139, 92, 246, 0.35);
      color: #a78bfa;
      &:hover { background: rgba(139,92,246,0.25); border-color: rgba(139,92,246,0.55); }
    `;
    return css`
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: #a1a1aa;
      &:hover { background: rgba(255,255,255,0.09); border-color: rgba(255,255,255,0.2); color: #fff; }
    `;
  }}

  &:active { transform: scale(0.97); }
`;

/* ─────────────────────────── Permission Error ─────────────────────────── */

export const PermissionError = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  background: rgba(239, 68, 68, 0.08);
  border: 1px solid rgba(239, 68, 68, 0.2);
  border-radius: 10px;
  font-size: 0.78rem;
  color: #fca5a5;
  line-height: 1.5;
  animation: ${fadeUp} 0.25s ease-out;
`;

export const SavedBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 600;
  background: rgba(34, 197, 94, 0.12);
  border: 1px solid rgba(34, 197, 94, 0.25);
  color: #22c55e;
  animation: ${fadeUp} 0.25s ease-out;
`;

export const ToggleContainer = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 0.75rem;
  font-weight: 600;
  color: #a1a1aa;
  user-select: none;
`;

export const ToggleSwitch = styled.div<{ $checked: boolean }>`
  position: relative;
  width: 32px;
  height: 18px;
  border-radius: 99px;
  background: ${props => props.$checked ? 'rgba(139, 92, 246, 0.6)' : 'rgba(255, 255, 255, 0.1)'};
  border: 1px solid ${props => props.$checked ? 'rgba(139, 92, 246, 0.8)' : 'rgba(255, 255, 255, 0.15)'};
  transition: all 0.2s ease;

  &::after {
    content: '';
    position: absolute;
    top: 2px;
    left: ${props => props.$checked ? '16px' : '2px'};
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #ffffff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    transition: all 0.2s ease;
  }
`;

export const HiddenInput = styled.input`
  display: none;
`;
