import React from 'react';
import { SpeakerHigh, SpeakerSlash } from '@phosphor-icons/react';
import { setSoundOn, useSoundOn } from '../services/sound';

interface Props {
  label?: string;
  onLabel?: string;
  offLabel?: string;
}

/** Sound on or off, remembered on this device. */
export const SoundToggle: React.FC<Props> = ({
  label = 'Sound',
  onLabel = 'Sound on',
  offLabel = 'Sound off',
}) => {
  const on = useSoundOn();
  const Icon = on ? SpeakerHigh : SpeakerSlash;
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={label}
      title={on ? onLabel : offLabel}
      data-sound-toggle=""
      onClick={() => setSoundOn(!on)}
      className="mm-btn mm-btn--pink mm-btn--small mm-btn--icon"
    >
      <Icon size={18} weight="bold" aria-hidden />
    </button>
  );
};
