'use client';

import React, {
    useCallback,
    useEffect,
    useRef,
    useState,
} from 'react';
import { Mic, MicOff, Pause, Play, RotateCcw, Square, Trash2, CheckCircle, AlertTriangle } from 'lucide-react';
import {
    ActionButton,
    AudioPlayerRow,
    CardHeader,
    CardSubtitle,
    CardTitle,
    CardTitleGroup,
    CenterArea,
    IdleHint,
    MicButton,
    MicRippleWrap,
    PermissionError,
    PlaybackSection,
    PlayPauseButton,
    ProgressBar,
    ProgressWrap,
    RecordedActions,
    RecordingDot,
    RippleRing,
    SavedBadge,
    StatusBadge,
    StopButton,
    TimeMeta,
    TimerDisplay,
    VoiceCard,
    WaveBar,
    WaveformWrap,
    ToggleContainer,
    ToggleSwitch,
    HiddenInput,
} from './VoiceReflection.styles';

/* ─── helpers ──────────────────────────────────────────────────────── */

const BARS = [
    { delay: '0s', height: '30%' },
    { delay: '0.1s', height: '60%' },
    { delay: '0.2s', height: '100%' },
    { delay: '0.3s', height: '70%' },
    { delay: '0.05s', height: '45%' },
    { delay: '0.15s', height: '85%' },
    { delay: '0.25s', height: '55%' },
    { delay: '0.35s', height: '40%' },
    { delay: '0.08s', height: '75%' },
    { delay: '0.18s', height: '95%' },
    { delay: '0.28s', height: '50%' },
    { delay: '0.38s', height: '35%' },
];

function formatTime(seconds: number): string {
    if (isNaN(seconds) || !isFinite(seconds)) return '00:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/* ─── types ──────────────────────────────────────────────────────────── */

type RecorderState = 'idle' | 'recording' | 'recorded';

export interface VoiceReflectionProps {
    /** Called whenever the recorded blob changes (or is deleted). Parent stores it. */
    onVoiceNoteChange: (blob: Blob | null) => void;
    /** Optional: pre-existing blob to show as recorded (for edit mode) */
    initialBlob?: Blob | null;
}

/* ─── component ─────────────────────────────────────────────────────── */

const VoiceReflection: React.FC<VoiceReflectionProps> = ({
    onVoiceNoteChange,
    initialBlob,
}) => {
    const [state, setState] = useState<RecorderState>(
        initialBlob ? 'recorded' : 'idle'
    );
    const [elapsed, setElapsed] = useState(0);
    const [blob, setBlob] = useState<Blob | null>(initialBlob ?? null);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [permissionError, setPermissionError] = useState<string | null>(null);
    const [useNoiseSuppression, setUseNoiseSuppression] = useState(true);

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);
    const streamRef = useRef<MediaStream | null>(null);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const progressRef = useRef<HTMLInputElement | null>(null);
    const isSeekingRef = useRef(false);

    /* build audio URL whenever blob changes */
    useEffect(() => {
        if (blob) {
            const url = URL.createObjectURL(blob);
            setAudioUrl(url);
            return () => URL.revokeObjectURL(url);
        } else {
            setAudioUrl(null);
        }
    }, [blob]);

    /* update progress bar CSS variable for gradient track */
    const updateProgressVar = useCallback((val: number, max: number) => {
        const pct = max > 0 ? (val / max) * 100 : 0;
        progressRef.current?.style.setProperty('--val', `${pct}%`);
    }, []);

    /* audio element event wiring */
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio || !audioUrl) return;

        audio.src = audioUrl;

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

        const onTime = () => {
            if (isSeekingRef.current) return;
            setCurrentTime(audio.currentTime);
            const d = isFinite(audio.duration) ? audio.duration : duration;
            updateProgressVar(audio.currentTime, d || 1);
        };

        const onEnded = () => {
            setIsPlaying(false);
            setCurrentTime(0);
            const d = isFinite(audio.duration) ? audio.duration : duration;
            updateProgressVar(0, d || 1);
        };

        audio.addEventListener('loadedmetadata', onLoaded);
        audio.addEventListener('timeupdate', onTime);
        audio.addEventListener('ended', onEnded);

        return () => {
            audio.removeEventListener('loadedmetadata', onLoaded);
            audio.removeEventListener('timeupdate', onTime);
            audio.removeEventListener('ended', onEnded);
        };
    }, [audioUrl, updateProgressVar, duration]);

    /* cleanup on unmount */
    useEffect(() => {
        return () => {
            stopTimer();
            stopStream();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    function stopTimer() {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
    }

    function stopStream() {
        streamRef.current?.getTracks().forEach(t => t.stop());
        streamRef.current = null;
    }

    /* ── start recording ── */
    const startRecording = async () => {
        setPermissionError(null);

        if (typeof window === 'undefined' || !navigator || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            setPermissionError(
                'Microphone access is not supported by your browser or requires a secure context (HTTPS / localhost). Please check your browser settings or try a different browser.'
            );
            return;
        }

        if (typeof MediaRecorder === 'undefined') {
            setPermissionError('Voice recording (MediaRecorder) is not supported by this browser.');
            return;
        }

        let stream: MediaStream;
        try {
            stream = await navigator.mediaDevices.getUserMedia({
                audio: useNoiseSuppression ? {
                    echoCancellation: true,
                    noiseSuppression: true,
                    autoGainControl: true
                } : true
            });
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : String(err);
            if (msg.toLowerCase().includes('denied') || msg.toLowerCase().includes('not allowed')) {
                setPermissionError(
                    'Microphone access was denied. Please allow microphone permission in your browser settings and try again.'
                );
            } else {
                setPermissionError(
                    `Could not access microphone: ${msg}`
                );
            }
            return;
        }

        streamRef.current = stream;
        chunksRef.current = [];

        const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
            ? 'audio/webm;codecs=opus'
            : MediaRecorder.isTypeSupported('audio/webm')
                ? 'audio/webm'
                : '';

        const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
        mediaRecorderRef.current = recorder;

        recorder.ondataavailable = (e) => {
            if (e.data.size > 0) chunksRef.current.push(e.data);
        };

        recorder.onstop = () => {
            const recorded = new Blob(chunksRef.current, {
                type: mimeType || 'audio/webm',
            });
            setBlob(recorded);
            onVoiceNoteChange(recorded);
            setState('recorded');
            stopStream();
        };

        recorder.start(100); // collect data every 100ms
        setState('recording');
        setElapsed(0);

        timerRef.current = setInterval(() => {
            setElapsed(prev => prev + 1);
        }, 1000);
    };

    /* ── stop recording ── */
    const stopRecording = () => {
        stopTimer();
        mediaRecorderRef.current?.stop();
    };

    /* ── delete / re-record ── */
    const deleteRecording = () => {
        setBlob(null);
        setAudioUrl(null);
        setIsPlaying(false);
        setCurrentTime(0);
        setDuration(0);
        setElapsed(0);
        onVoiceNoteChange(null);
        setState('idle');
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.src = '';
        }
    };

    /* ── play / pause ── */
    const togglePlayback = (e: React.MouseEvent | React.TouchEvent) => {
        e?.stopPropagation?.();
        const audio = audioRef.current;
        if (!audio) return;
        if (isPlaying) {
            audio.pause();
            setIsPlaying(false);
        } else {
            audio.play().catch(err => console.log('Playback error:', err));
            setIsPlaying(true);
        }
    };

    /* ── seek ── */
    const seekTo = (value: number) => {
        const audio = audioRef.current;
        if (!audio) return;
        audio.currentTime = value;
        setCurrentTime(value);
        updateProgressVar(value, duration);
    };

    const handleSeek = (e: React.FormEvent<HTMLInputElement> | React.ChangeEvent<HTMLInputElement>) => {
        seekTo(parseFloat(e.currentTarget.value));
    };

    /* hidden audio element always in the DOM */
    const audioEl = <audio ref={audioRef} preload="metadata" />;

    /* ──────────────────── IDLE STATE ──────────────────── */
    if (state === 'idle') {
        return (
            <VoiceCard
                className="voice-reflection-card"
                onTouchStart={(e) => { }} // Allow default touch behavior
            >
                {audioEl}
                <CardHeader style={{ alignItems: 'center' }}>
                    <CardTitleGroup>
                        <CardTitle>Voice Reflection</CardTitle>
                        <CardSubtitle>Record your post-trade thoughts &amp; mindset</CardSubtitle>
                    </CardTitleGroup>
                    <ToggleContainer htmlFor="noise-suppression-toggle">
                        <HiddenInput
                            id="noise-suppression-toggle"
                            type="checkbox"
                            checked={useNoiseSuppression}
                            onChange={(e) => setUseNoiseSuppression(e.target.checked)}
                        />
                        <span>Noise Removal</span>
                        <ToggleSwitch $checked={useNoiseSuppression} />
                    </ToggleContainer>
                </CardHeader>

                {permissionError && (
                    <PermissionError>
                        <AlertTriangle size={15} style={{ flexShrink: 0, marginTop: 1 }} />
                        {permissionError}
                    </PermissionError>
                )}

                <CenterArea style={{ paddingTop: permissionError ? 16 : 0 }}>
                    <MicRippleWrap>
                        <MicButton
                            type="button"
                            aria-label="Start voice recording"
                            onClick={startRecording}
                            onTouchEnd={(e) => {
                                e.preventDefault();
                                startRecording();
                            }}
                        >
                            <Mic size={30} color="#c4b5fd" />
                        </MicButton>
                    </MicRippleWrap>
                    <IdleHint>Tap to record your voice reflection</IdleHint>
                </CenterArea>
            </VoiceCard>
        );
    }

    /* ──────────────────── RECORDING STATE ──────────────────── */
    if (state === 'recording') {
        return (
            <VoiceCard className="voice-reflection-card">
                {audioEl}
                <CardHeader>
                    <CardTitleGroup>
                        <CardTitle>Voice Reflection</CardTitle>
                        <CardSubtitle>Speak freely — your words stay private</CardSubtitle>
                    </CardTitleGroup>
                    <StatusBadge $recording>
                        <RecordingDot />
                        REC
                    </StatusBadge>
                </CardHeader>

                <CenterArea>
                    {/* Animated waveform */}
                    <WaveformWrap>
                        {BARS.map((b, i) => (
                            <WaveBar key={i} $delay={b.delay} $height={b.height} />
                        ))}
                    </WaveformWrap>

                    {/* Live timer */}
                    <TimerDisplay>{formatTime(elapsed)}</TimerDisplay>

                    {/* Pulsing mic */}
                    <MicRippleWrap>
                        <RippleRing />
                        <RippleRing $delay="0.6s" />
                        <MicButton
                            type="button"
                            $recording
                            aria-label="Recording in progress"
                            $disabled
                            style={{ cursor: 'default' }}
                        >
                            <Mic size={30} color="#fca5a5" />
                        </MicButton>
                    </MicRippleWrap>

                    {/* Stop button */}
                    <StopButton
                        type="button"
                        onClick={stopRecording}
                        aria-label="Stop recording"
                        onTouchEnd={(e) => {
                            e.preventDefault();
                            stopRecording();
                        }}
                    >
                        <Square size={14} fill="currentColor" />
                        Stop Recording
                    </StopButton>
                </CenterArea>
            </VoiceCard>
        );
    }

    /* ──────────────────── RECORDED STATE ──────────────────── */
    return (
        <VoiceCard className="voice-reflection-card">
            {audioEl}
            <CardHeader>
                <CardTitleGroup>
                    <CardTitle>Voice Reflection</CardTitle>
                    <CardSubtitle>Preview before saving with your entry</CardSubtitle>
                </CardTitleGroup>
                <SavedBadge>
                    <CheckCircle size={11} />
                    Saved
                </SavedBadge>
            </CardHeader>

            <PlaybackSection>
                <AudioPlayerRow>
                    <PlayPauseButton
                        type="button"
                        $playing={isPlaying}
                        onClick={togglePlayback}
                        onTouchEnd={(e) => {
                            e.preventDefault();
                            togglePlayback(e);
                        }}
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                    >
                        {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                    </PlayPauseButton>

                    <ProgressWrap>
                        <ProgressBar
                            id="vr-progress-bar"
                            ref={progressRef}
                            type="range"
                            min={0}
                            max={isFinite(duration) ? duration : 0}
                            step={0.01}
                            value={currentTime}
                            onInput={handleSeek}
                            onChange={handleSeek}
                            onPointerDown={() => { isSeekingRef.current = true; }}
                            onPointerUp={(event) => {
                                seekTo(parseFloat((event.currentTarget as HTMLInputElement).value));
                                isSeekingRef.current = false;
                            }}
                            onTouchStart={(e) => {
                                e.stopPropagation();
                                isSeekingRef.current = true;
                            }}
                            onTouchEnd={(event) => {
                                seekTo(parseFloat((event.currentTarget as HTMLInputElement).value));
                                isSeekingRef.current = false;
                            }}
                            aria-label="Audio seek"
                        />
                        <TimeMeta>
                            <span>{formatTime(Math.floor(currentTime))}</span>
                            <span>{isFinite(duration) && duration > 0 ? formatTime(Math.floor(duration)) : '--:--'}</span>
                        </TimeMeta>
                    </ProgressWrap>
                </AudioPlayerRow>

                <RecordedActions>
                    <ActionButton
                        type="button"
                        $variant="ghost"
                        onClick={deleteRecording}
                        onTouchEnd={(e) => {
                            e.preventDefault();
                            deleteRecording();
                        }}
                        aria-label="Delete recording"
                    >
                        <Trash2 size={14} />
                        Delete
                    </ActionButton>
                    <ActionButton
                        type="button"
                        $variant="primary"
                        onClick={deleteRecording}
                        onTouchEnd={(e) => {
                            e.preventDefault();
                            deleteRecording();
                        }}
                        aria-label="Record again"
                    >
                        <RotateCcw size={14} />
                        Record Again
                    </ActionButton>
                </RecordedActions>
            </PlaybackSection>
        </VoiceCard>
    );
};

export default VoiceReflection;
