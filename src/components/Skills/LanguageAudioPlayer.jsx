import { useEffect, useRef, useState } from 'react';
import { IconButton, Tab, Tabs } from '@mui/material';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';

const waveformBars = [
  24, 38, 58, 34, 72, 46, 28, 64, 86, 48, 34, 70, 52, 30, 78, 42,
  60, 90, 44, 28, 68, 50, 82, 36, 58, 76, 32, 66, 42, 84, 54, 28,
  72, 46, 62, 34, 80, 52, 30, 68,
];

const getLanguageKey = (language, index) =>
  language.id ?? language.lang ?? language.label ?? `language-${index}`;

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds)) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remainder}`;
};

export default function LanguageAudioPlayer({
  languages = [],
  src = '',
  type = 'audio/mpeg',
  title = 'Language sample',
  unavailableMessage = 'Audio playback is not available in this browser.',
  errorMessage = 'The audio sample could not be played.',
  className = '',
}) {
  const [selectedLanguageKey, setSelectedLanguageKey] = useState(() =>
    languages[0] ? getLanguageKey(languages[0], 0) : false,
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef(null);

  const selectedIndex = languages.findIndex(
    (language, index) => getLanguageKey(language, index) === selectedLanguageKey,
  );
  const languageIndex = selectedIndex < 0 ? 0 : selectedIndex;
  const language = languages[languageIndex] ?? null;
  const selectedKey = language ? getLanguageKey(language, languageIndex) : false;
  const audioSrc = language?.audioSrc || src;
  const audioType = language?.audioType || type;
  const canPlay = Boolean(audioSrc);
  const progress = duration > 0 ? currentTime / duration : 0;

  useEffect(() => {
    const audio = audioRef.current;
    audio?.pause();
    if (audio) {
      audio.currentTime = 0;
      audio.load();
    }

    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setHasError(false);

    return () => {
      audio?.pause();
    };
  }, [selectedKey, audioSrc]);

  const togglePlayback = async () => {
    if (!audioSrc || !audioRef.current) return;

    setHasError(false);
    const audio = audioRef.current;
    if (!audio.paused) {
      audio.pause();
      return;
    }

    try {
      await audio.play();
    } catch {
      setHasError(true);
      setIsPlaying(false);
    }
  };

  const handleSeek = (event) => {
    const nextTime = Number(event.target.value);
    if (!audioRef.current || !Number.isFinite(nextTime)) return;
    audioRef.current.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  return (
    <div className={`language-audio-player ${className}`.trim()} role="group" aria-label={title}>
      {languages.length > 0 && (
        <Tabs
          className="language-filter"
          value={selectedKey}
          onChange={(_, value) => setSelectedLanguageKey(value)}
          aria-label="Select language sample"
          selectionFollowsFocus
          centered
        >
          {languages.map((item, index) => (
            <Tab
              key={getLanguageKey(item, index)}
              label={item.label}
              value={getLanguageKey(item, index)}
            />
          ))}
        </Tabs>
      )}

      {language && (
        <>
          <div className={`language-player-layout ${isPlaying ? 'is-playing' : ''}`}>
            <div className="language-player-orb-wrap">
              <span className="language-player-orb-halo" aria-hidden="true" />
              <IconButton
                className="language-player-play"
                type="button"
                aria-label={
                  canPlay
                    ? `${isPlaying ? 'Pause' : 'Play'} ${language.label} audio sample`
                    : `Audio sample for ${language.label} is not configured`
                }
                title={
                  canPlay
                    ? `${isPlaying ? 'Pause' : 'Play'} ${language.label} sample`
                    : 'Add an audio recording to enable playback'
                }
                disabled={!canPlay}
                onClick={togglePlayback}
              >
                {isPlaying ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />}
              </IconButton>
            </div>

            <div className="language-player-controls">
              <div className="language-player-heading">
                <div>
                  <h4>{language.label}</h4>
                  {language.level && <span>{language.level}</span>}
                </div>
                <span className="language-player-status" aria-live="polite">
                  {hasError
                    ? 'Playback error'
                    : isPlaying
                      ? 'Now playing'
                      : audioSrc ? 'Audio sample' : 'Coming soon'}
                </span>
              </div>

              <div className="language-player-timeline">
                <span className="language-player-time">
                  {audioSrc ? formatTime(currentTime) : '--:--'}
                </span>
                <div className={`language-waveform ${isPlaying ? 'is-playing' : ''}`}>
                  <div className="language-waveform-bars" aria-hidden="true">
                    {waveformBars.map((height, index) => (
                      <span
                        key={index}
                        className={`language-waveform-bar ${
                          progress >= (index + 1) / waveformBars.length ? 'is-played' : ''
                        }`}
                        style={{
                          '--bar-height': `${height}%`,
                          '--bar-delay': `${(index % 9) * -0.07}s`,
                        }}
                      />
                    ))}
                  </div>
                  <input
                    className="language-waveform-seek"
                    type="range"
                    min="0"
                    max={duration || 0}
                    step="0.1"
                    value={Math.min(currentTime, duration)}
                    disabled={!audioSrc || duration <= 0}
                    aria-label={`Seek ${language.label} audio sample`}
                    onChange={handleSeek}
                  />
                </div>
                <span className="language-player-time">
                  {audioSrc ? formatTime(duration) : '--:--'}
                </span>
              </div>
            </div>
          </div>

          {audioSrc && (
            <audio
              ref={audioRef}
              className="language-player-audio"
              preload="metadata"
              aria-hidden="true"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
              onLoadedMetadata={(event) => {
                const nextDuration = event.currentTarget.duration;
                setDuration(Number.isFinite(nextDuration) ? nextDuration : 0);
              }}
              onEnded={() => setIsPlaying(false)}
              onError={() => setHasError(true)}
              onCanPlay={() => setHasError(false)}
            >
              <source src={audioSrc} type={audioType} />
            </audio>
          )}
          {hasError && <p className="audio-unavailable" role="alert">{errorMessage}</p>}
          {!canPlay && <p className="audio-unavailable">{unavailableMessage}</p>}
        </>
      )}
    </div>
  );
}
