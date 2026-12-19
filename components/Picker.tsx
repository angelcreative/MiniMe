import React from 'react';
import { play } from '../services/sound';

interface Option<T extends string> {
  id: T;
  label: string;
  /** Small drawn face shown before the label. */
  face?: string;
}

interface PickerProps<T extends string> {
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  size?: 'sm' | 'md';
  className?: string;
}

/** A choice made of 3D buttons: the selected one is yellow and stays pushed in. */
export function Picker<T extends string>({
  options,
  value,
  onChange,
  label,
  size = 'md',
  className = '',
}: PickerProps<T>) {
  return (
    <div role="group" aria-label={label} className={`mm-pick ${className}`}>
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          aria-pressed={opt.id === value}
          onClick={() => {
            if (opt.id !== value) play('select');
            onChange(opt.id);
          }}
          className={`mm-btn mm-btn--pink ${size === 'sm' ? 'mm-btn--small' : ''}`}
        >
          {opt.face && <img src={opt.face} alt="" />}
          {opt.label}
        </button>
      ))}
    </div>
  );
}
