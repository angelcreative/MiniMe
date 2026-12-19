import { play } from '../services/sound';

/**
 * Every button and link on the landing makes a sound, from one listener.
 * The yellow buttons tap fully, everything else taps softly, the FAQ opens and
 * closes. Links that leave the page wait a moment so the tap is heard.
 */
export function bindLandingSounds(): () => void {
  const onClick = (event: MouseEvent) => {
    const target = event.target as Element | null;
    const el = target?.closest('a, button, summary');
    if (!el) return;
    // The picker and the sound toggle play their own sounds.
    if (el.closest('.mm-pick') || el.hasAttribute('data-sound-toggle')) return;

    if (el.tagName === 'SUMMARY') {
      play(el.parentElement?.hasAttribute('open') ? 'close' : 'open');
      return;
    }

    const yellow = el.classList.contains('mm-btn') && !el.classList.contains('mm-btn--pink');
    play('tap', { emphasis: yellow ? 'normal' : 'subtle' });

    if (el instanceof HTMLAnchorElement) {
      const url = new URL(el.href, location.href);
      const leaves = url.origin === location.origin && url.pathname !== location.pathname;
      const newTab = event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0 || el.target;
      if (leaves && !newTab && !event.defaultPrevented) {
        event.preventDefault();
        window.setTimeout(() => location.assign(url.href), 160);
      }
    }
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
