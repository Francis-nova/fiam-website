import { site } from '@/config/site';
import { Glyph } from './Glyph';
import u from './ui.module.css';

export function GooglePlayButton({ className = '' }: { className?: string }) {
  return (
    <a className={`${u.btn} ${u.btnDark} ${className}`} href={site.playStoreUrl} target="_blank" rel="noopener">
      <Glyph name="play" />
      <span className={u.stack}>
        <small>Get it on</small>Google Play
      </span>
    </a>
  );
}

export function AppStoreButton({ tone = 'soft', className = '' }: { tone?: 'soft' | 'green'; className?: string }) {
  return (
    <a
      className={`${u.btn} ${tone === 'green' ? u.btnGreen : u.btnSoft} ${className}`}
      href={site.appStoreUrl}
      target="_blank"
      rel="noopener"
    >
      <Glyph name="apple" />
      <span className={u.stack}>
        <small>Download on the</small>App Store
      </span>
    </a>
  );
}
