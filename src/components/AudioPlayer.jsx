import { useState, useRef, useEffect, useCallback } from 'react';

const SPEEDS = [1, 1.25, 1.5, 2];
const STORAGE_PREFIX = 'audio-player-';
const BAR_COUNT = 80;
const BAR_GAP = 2;

function formatTime(seconds) {
  if (!seconds || !isFinite(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function extractPeaks(audioBuffer, count) {
  const channel = audioBuffer.getChannelData(0);
  const blockSize = Math.floor(channel.length / count);
  const peaks = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    let max = 0;
    const start = i * blockSize;
    for (let j = 0; j < blockSize; j++) {
      const v = Math.abs(channel[start + j]);
      if (v > max) max = v;
    }
    peaks[i] = max;
  }
  const peakMax = Math.max(...peaks) || 1;
  for (let i = 0; i < count; i++) peaks[i] /= peakMax;
  return Array.from(peaks);
}

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  );
}

function Waveform({ peaks, progress, onPointerDown, waveRef }) {
  const barWidth = `calc((100% - ${(BAR_COUNT - 1) * BAR_GAP}px) / ${BAR_COUNT})`;

  return (
    <div
      ref={waveRef}
      onPointerDown={onPointerDown}
      role="slider"
      aria-label="Seek"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      style={{
        flex: 1,
        height: 32,
        display: 'flex',
        alignItems: 'center',
        gap: BAR_GAP,
        cursor: 'pointer',
        touchAction: 'none',
        position: 'relative',
      }}
    >
      {peaks.map((peak, i) => {
        const barProgress = (i / BAR_COUNT) * 100;
        const played = barProgress < progress;
        const h = Math.max(3, peak * 28);
        return (
          <div
            key={i}
            style={{
              width: barWidth,
              height: h,
              flexShrink: 0,
              borderRadius: 1.5,
              background: played ? 'var(--accent, #025F4C)' : '#dadada',
              transition: 'background 0.1s',
            }}
          />
        );
      })}
    </div>
  );
}

function WaveformPlaceholder() {
  return (
    <div style={{ flex: 1, height: 32, display: 'flex', alignItems: 'center', gap: BAR_GAP }}>
      {Array.from({ length: BAR_COUNT }, (_, i) => (
        <div
          key={i}
          style={{
            width: `calc((100% - ${(BAR_COUNT - 1) * BAR_GAP}px) / ${BAR_COUNT})`,
            height: Math.max(3, Math.sin(i * 0.3) * 10 + Math.random() * 6 + 4),
            flexShrink: 0,
            borderRadius: 1.5,
            background: '#eee',
          }}
        />
      ))}
    </div>
  );
}

export default function AudioPlayer({ src, title }) {
  const audioRef = useRef(null);
  const waveRef = useRef(null);
  const draggingRef = useRef(false);

  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [collapsed, setCollapsed] = useState(false);
  const [error, setError] = useState(false);
  const [peaks, setPeaks] = useState(null);

  const storageKey = STORAGE_PREFIX + src;

  useEffect(() => {
    let cancelled = false;
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    fetch(src)
      .then(r => r.arrayBuffer())
      .then(buf => ctx.decodeAudioData(buf))
      .then(decoded => {
        if (!cancelled) setPeaks(extractPeaks(decoded, BAR_COUNT));
      })
      .catch(() => {});
    return () => { cancelled = true; ctx.close(); };
  }, [src]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const saved = sessionStorage.getItem(storageKey);
    if (saved) {
      const t = parseFloat(saved);
      if (isFinite(t) && t > 0) audio.currentTime = t;
    }

    const onLoadedMetadata = () => setDuration(audio.duration);
    const onTimeUpdate = () => {
      if (!draggingRef.current) setCurrentTime(audio.currentTime);
      sessionStorage.setItem(storageKey, String(audio.currentTime));
    };
    const onEnded = () => setPlaying(false);
    const onError = () => setError(true);

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
  }, [storageKey]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
      setPlaying(true);
    } else {
      audio.pause();
      setPlaying(false);
    }
  }, []);

  const cycleSpeed = useCallback(() => {
    setSpeedIndex(prev => {
      const next = (prev + 1) % SPEEDS.length;
      if (audioRef.current) audioRef.current.playbackRate = SPEEDS[next];
      return next;
    });
  }, []);

  const seekFromEvent = useCallback((e) => {
    const bar = waveRef.current;
    const audio = audioRef.current;
    if (!bar || !audio || !duration) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * duration;
    setCurrentTime(audio.currentTime);
  }, [duration]);

  const onPointerDown = useCallback((e) => {
    draggingRef.current = true;
    seekFromEvent(e);
    const onMove = (ev) => seekFromEvent(ev);
    const onUp = () => {
      draggingRef.current = false;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }, [seekFromEvent]);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  if (collapsed) {
    return (
      <>
        <audio ref={audioRef} src={src} preload="metadata" />
        <button
          onClick={() => setCollapsed(false)}
          style={styles.collapsedPill}
          aria-label="Expand audio player"
        >
          <span style={styles.collapsedLabel}>Listen</span>
          <PlayIcon />
        </button>
      </>
    );
  }

  return (
    <>
      <audio ref={audioRef} src={src} preload="metadata" />
      <div style={styles.pill}>
        <div style={styles.inner}>
          <button onClick={togglePlay} style={styles.playBtn} aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>

          <span style={styles.time}>{formatTime(currentTime)}</span>

          {peaks ? (
            <Waveform
              peaks={peaks}
              progress={progress}
              onPointerDown={onPointerDown}
              waveRef={waveRef}
            />
          ) : (
            <WaveformPlaceholder />
          )}

          <span style={styles.time}>{formatTime(duration)}</span>

          <button onClick={cycleSpeed} style={styles.speedBtn}>
            {SPEEDS[speedIndex]}x
          </button>

          <button onClick={() => setCollapsed(true)} style={styles.closeBtn} aria-label="Collapse player">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {error && <div style={styles.error}>Audio file not available</div>}
      </div>
    </>
  );
}

const pillBase = {
  position: 'fixed',
  bottom: '1.5em',
  left: '50%',
  transform: 'translateX(-50%)',
  zIndex: 1000,
  background: 'rgba(255, 255, 255, 0.82)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  border: '1px solid rgba(0, 0, 0, 0.08)',
  boxShadow: '0 4px 24px rgba(0, 0, 0, 0.08), 0 1px 4px rgba(0, 0, 0, 0.04)',
};

const styles = {
  pill: {
    ...pillBase,
    width: 'calc(100% - 2em)',
    maxWidth: 560,
    borderRadius: 28,
    padding: '0 4px',
    height: 56,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  collapsedPill: {
    ...pillBase,
    borderRadius: 28,
    padding: '8px 16px 8px 14px',
    minHeight: 44,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    cursor: 'pointer',
    fontFamily: '"DM Sans", sans-serif',
    color: 'var(--accent, #025F4C)',
  },
  collapsedLabel: {
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: '0.01em',
  },
  inner: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    width: '100%',
  },
  playBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#222',
    borderRadius: '50%',
    flexShrink: 0,
    minWidth: 44,
    minHeight: 44,
  },
  time: {
    fontFamily: '"DM Sans", sans-serif',
    fontSize: 12,
    color: '#666',
    fontVariantNumeric: 'tabular-nums',
    minWidth: 32,
    textAlign: 'center',
    flexShrink: 0,
    userSelect: 'none',
  },
  speedBtn: {
    background: 'none',
    border: '1px solid #ddd',
    borderRadius: 4,
    cursor: 'pointer',
    padding: '6px 10px',
    fontFamily: '"DM Sans", sans-serif',
    fontSize: 12,
    fontWeight: 600,
    color: '#444',
    flexShrink: 0,
    minWidth: 44,
    minHeight: 32,
    textAlign: 'center',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#999',
    flexShrink: 0,
    minWidth: 44,
    minHeight: 44,
  },
  error: {
    position: 'absolute',
    top: -24,
    left: '50%',
    transform: 'translateX(-50%)',
    fontSize: 11,
    color: '#999',
    whiteSpace: 'nowrap',
  },
};
