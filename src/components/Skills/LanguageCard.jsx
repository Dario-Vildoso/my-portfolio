import { Card, CardContent } from '@mui/material';
import LanguageRow from './LanguageRow.jsx';

export default function LanguageCard({
  languages = [],
  buttonLabel = 'Listen',
  unavailableMessage = 'Audio playback is not available in this browser.',
  audioButtonClassName = '',
  className = '',
}) {
  const audioAvailable =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    'SpeechSynthesisUtterance' in window;

  return (
    <Card className={`language-card ${className}`.trim()} elevation={0}>
      <CardContent>
        {languages.map((language, index) => (
          <LanguageRow
            key={language.id ?? language.lang ?? language.label ?? index}
            language={language}
            buttonLabel={buttonLabel}
            audioAvailable={audioAvailable}
            audioButtonClassName={audioButtonClassName}
          />
        ))}
        {!audioAvailable && languages.length > 0 && (
          <p className="audio-unavailable">{unavailableMessage}</p>
        )}
      </CardContent>
    </Card>
  );
}
