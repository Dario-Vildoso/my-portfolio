import { useEffect } from 'react';
import { Button } from '@mui/material';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import VolumeUpRoundedIcon from '@mui/icons-material/VolumeUpRounded';

export default function LanguageAudioButton({
  sample,
  lang,
  label = 'Listen',
  ariaLabel = `Play sample in ${lang}`,
  rate = 1,
  pitch = 1,
  className = '',
  playIcon = <PlayArrowRoundedIcon />,
  unavailableIcon = <VolumeUpRoundedIcon />,
  audioAvailable,
}) {
  const canPlayAudio =
    audioAvailable ??
    (typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      'SpeechSynthesisUtterance' in window);

  useEffect(() => () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const playSample = () => {
    if (!canPlayAudio) return;

    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(sample);
    utterance.lang = lang;
    utterance.rate = rate;
    utterance.pitch = pitch;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <Button
      className={className}
      aria-label={ariaLabel}
      disabled={!canPlayAudio}
      onClick={playSample}
      startIcon={canPlayAudio ? playIcon : unavailableIcon}
    >
      {label}
    </Button>
  );
}
