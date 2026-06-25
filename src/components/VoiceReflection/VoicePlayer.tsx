'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import styled, { keyframes } from 'styled-components';

const playPulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(139, 92, 246, 0.2); }
  50% { box-shadow: 0 0 12px 2px rgba(139, 92, 246, 0.4); }
`;

const PlayerContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.02), rgba(255, 255, 255, 0.01));
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 10px 16px;
  margin-top: 12px;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  @media (max-width: 480px) {
    padding: 12px;
    gap: 10px;
  }
`;

const PlayButton = styled.button<{ $playing: boolean }>`
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid ${props => props.$playing ? 'rgba(139, 92, 246, 0.4)' : 'rgba(255, 255, 255, 0.1)'};
  background: ${props => props.$playing ? 'rgba(139, 92, 246, 0.15)' : 'rgba(255, 255, 255, 0.03)'};
  color: ${props => props.$playing ? '#a78bfa' : '#ffffff'};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  animation: ${props => props.$playing ? playPulse : 'none'} 2s infinite ease-in-out;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.2);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const TrackInfo = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Title = styled.span`
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #a1a1aa;
`;

const TimelineContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`;

const SeekSlider = styled.input`
  flex: 1;
  min-width: 0;
  height: 22px;
  border-radius: 2px;
  appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  background: linear-gradient(
    to right,
    rgba(139, 92, 246, 0.7) var(--val, 0%),
    rgba(255, 255, 255, 0.1) var(--val, 0%)
  );
  background-size: 100% 3px;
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
    box-shadow: 0 0 6px rgba(139, 92, 246, 0.5);
  }

  &::-moz-range-thumb {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #8b5cf6;
    border: none;
    cursor: pointer;
    box-shadow: 0 0 6px rgba(139, 92, 246, 0.5);
  }
`;

const TimeLabel = styled.span`
  font-size: 0.68rem;
  color: #52525b;
  font-family: 'JetBrains Mono', monospace;
  font-variant-numeric: tabular-nums;
  min-width: 32px;
`;

const MuteButton = styled.button`
  background: transparent;
  border: none;
  color: #52525b;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  transition: color 0.2s ease;

  &:hover {
    color: #a1a1aa;
  }
`;

interface VoicePlayerProps {
  id: string;
  src: string;
  currentlyPlayingId: string | null;
  onPlay: (id: string) => void;
}

const VoicePlayer: React.FC<VoicePlayerProps> = ({ id, src, currentlyPlayingId, onPlay }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isSeekingRef = useRef(false);
  const sliderId = useRef(`slider-${Math.random().toString(36).substr(2, 9)}`);

  const updateSliderPercentage = useCallback((current: number, max: number) => {
    const pct = max > 0 ? (current / max) * 100 : 0;
    const el = document.getElementById(sliderId.current) as HTMLInputElement | null;
    if (el) el.style.setProperty('--val', `${pct}%`);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onLoaded = () => {
      if (audio.duration === Infinity) {
        audio.currentTime = 1e9; // seek to end
        const getDuration = () => {
          audio.currentTime = 0; // reset
          audio.removeEventListener('timeupdate', getDuration);
          setDuration(audio.duration || 0);
        };
        audio.addEventListener('timeupdate', getDuration);
      } else {
        setDuration(audio.duration || 0);
      }
    };
    const onTimeUpdate = () => {
      if (isSeekingRef.current) return;
      setCurrentTime(audio.currentTime);
      const d = isFinite(audio.duration) ? audio.duration : duration;
      updateSliderPercentage(audio.currentTime, d || 1);
    };
    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
      const d = isFinite(audio.duration) ? audio.duration : duration;
      updateSliderPercentage(0, d || 1);
    };

    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
    };
  }, [src, updateSliderPercentage, duration]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (currentlyPlayingId !== id && isPlaying) {
      audio.pause();
      setIsPlaying(false);
    }
  }, [currentlyPlayingId, id, isPlaying]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      onPlay(id);
      audio.play();
      setIsPlaying(true);
    }
  };

  const seekTo = (value: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value;
    setCurrentTime(value);
    updateSliderPercentage(value, duration);
  };

  const handleSeek = (e: React.FormEvent<HTMLInputElement> | React.ChangeEvent<HTMLInputElement>) => {
    seekTo(parseFloat(e.currentTarget.value));
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs) || !isFinite(secs)) return '--:--';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <PlayerContainer>
      <audio ref={audioRef} src={src} preload="metadata" />
      <PlayButton type="button" onClick={togglePlay} $playing={isPlaying} aria-label={isPlaying ? 'Pause reflection' : 'Play reflection'}>
        {isPlaying ? <Pause size={16} /> : <Play size={16} style={{ marginLeft: isPlaying ? 0 : 2 }} />}
      </PlayButton>
      <TrackInfo>
        <Title>Voice Reflection</Title>
        <TimelineContainer>
          <TimeLabel>{formatTime(currentTime)}</TimeLabel>
          <SeekSlider
            id={sliderId.current}
            type="range"
            min={0}
            max={isFinite(duration) ? duration : 0}
            step={0.05}
            value={currentTime}
            onInput={handleSeek}
            onChange={handleSeek}
            onPointerDown={() => { isSeekingRef.current = true; }}
            onPointerUp={(event) => {
              seekTo(parseFloat((event.currentTarget as HTMLInputElement).value));
              isSeekingRef.current = false;
            }}
            onTouchStart={() => { isSeekingRef.current = true; }}
            onTouchEnd={(event) => {
              seekTo(parseFloat((event.currentTarget as HTMLInputElement).value));
              isSeekingRef.current = false;
            }}
            aria-label="Seek track"
          />
          <TimeLabel>{isFinite(duration) && duration > 0 ? formatTime(duration) : '--:--'}</TimeLabel>
        </TimelineContainer>
      </TrackInfo>
      <MuteButton type="button" onClick={toggleMute} aria-label={isMuted ? 'Unmute' : 'Mute'}>
        {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
      </MuteButton>
    </PlayerContainer>
  );
};

export default VoicePlayer;
