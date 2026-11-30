import { useState } from 'react';

export default function LanguageAudioPlayer({
  src = '',
  type = 'audio/mpeg',
  title = 'Play a language sample',
  className = '',
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`language-file-audio ${className}`.trim()}>
      <audio
        controls
        preload="metadata"
        aria-label={title}
        onError={() => setHasError(true)}
        onCanPlay={() => setHasError(false)}
      >
        {src && <source src={src} type={type} />}
        Your browser does not support audio playback.
      </audio>
      {hasError && <p className="audio-unavailable">The audio file could not be loaded.</p>}
      {!src && <p className="audio-unavailable">Set languageAudioSrc to the path of your audio file.</p>}
    </div>
  );
}
