import React from 'react';
import { SpeakerHigh, SpeakerSlash } from '@phosphor-icons/react';
import { useLanguage } from '../i18n/LanguageContext';
import { setSoundOn, useSoundOn } from '../services/sound';

/** Sound on or off, remembered on this device. */
export const SoundToggle: React.FC = () => {
  const { t } = useLanguage();
  const on = useSoundOn();
  const Icon = on ? SpeakerHigh : SpeakerSlash;
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={t.sound}
      title={on ? t.soundOn : t.soundOff}
      onClick={() => setSoundOn(!on)}
      className="mm-btn mm-btn--pink mm-btn--small mm-btn--icon"
    >
      <Icon size={18} weight="bold" aria-hidden />
    </button>
  );
};
