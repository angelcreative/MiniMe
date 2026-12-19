/**
 * MiniMe's interface sounds, synthesised live by ruido (https://ruido.ana.sh).
 * Wood theme: marimba and wood blocks, like the toy buttons. Sound follows only
 * what the visitor does; the long wait for the portrait stays silent.
 */
import { play as ruidoPlay, setEnabled, setTheme, setVolume, unlock } from '@anaarsonist/ruido';
import { wood } from '@anaarsonist/ruido/themes';
import { useSyncExternalStore } from 'react';

type Cue = Parameters<typeof ruidoPlay>[0];
type Options = Parameters<typeof ruidoPlay>[1];

const KEY = 'minime.sound';
const listeners = new Set<() => void>();

function readStored(): boolean {
  try {
    return localStorage.getItem(KEY) !== 'off';
  } catch {
    return true;
  }
}

let on = typeof window !== 'undefined' ? readStored() : false;

if (typeof window !== 'undefined') {
  setTheme(wood);
  setVolume(0.6);
  setEnabled(on);
}

/** Plays a cue if sound is on. Browsers drop it until the first tap, which is fine. */
export function play(cue: Cue, options?: Options): void {
  if (!on) return;
  try {
    ruidoPlay(cue, options);
  } catch {
    /* Sound is decoration: never let it break the page. */
  }
}

export function isSoundOn(): boolean {
  return on;
}

/** Called from the toggle's own click, so the browser lets audio start. */
export function setSoundOn(value: boolean): void {
  on = value;
  setEnabled(value);
  try {
    localStorage.setItem(KEY, value ? 'on' : 'off');
  } catch {
    /* private mode: the choice lasts for this visit */
  }
  if (value) {
    void unlock().then(() => play('toggle'));
  }
  listeners.forEach((fn) => fn());
}

export function useSoundOn(): boolean {
  return useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    () => on,
    () => false
  );
}
