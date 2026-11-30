import LanguageAudioButton from './LanguageAudioButton.jsx';

export default function LanguageRow({
  language,
  buttonLabel = 'Listen',
  audioAvailable,
  className = '',
  audioButtonClassName = '',
}) {
  return (
    <div className={`language-row ${className}`.trim()}>
      <div>
        <span>{language.label}</span>
        {language.level && <strong>{language.level}</strong>}
      </div>
      <LanguageAudioButton
        sample={language.sample}
        lang={language.lang}
        label={buttonLabel}
        ariaLabel={language.audioAriaLabel ?? `Play sample in ${language.label}`}
        rate={language.rate}
        pitch={language.pitch}
        audioAvailable={audioAvailable}
        className={`language-audio ${audioButtonClassName}`.trim()}
      />
    </div>
  );
}
