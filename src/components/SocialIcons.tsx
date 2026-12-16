import type { SVGProps } from 'react';
import type { SocialKey } from '../data/settings';

type IconProps = SVGProps<SVGSVGElement>;
const base = { width: '1em', height: '1em', viewBox: '0 0 24 24', 'aria-hidden': true } as const;

export const FacebookIcon = (p: IconProps) => (
  <svg {...base} {...p}><path fill="currentColor" d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z" /></svg>
);
export const InstagramIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
  </svg>
);
export const YoutubeIcon = (p: IconProps) => (
  <svg {...base} {...p}><path fill="currentColor" d="M22 8.2c-.2-1.6-1-2.7-2.6-2.9C16.9 5 12 5 12 5s-4.9 0-7.4.3C3 5.5 2.2 6.6 2 8.2 1.8 9.6 1.8 12 1.8 12s0 2.4.2 3.8c.2 1.6 1 2.7 2.6 2.9 2.5.3 7.4.3 7.4.3s4.9 0 7.4-.3c1.6-.2 2.4-1.3 2.6-2.9.2-1.4.2-3.8.2-3.8s0-2.4-.2-3.8zM10 15V9l5.2 3z" /></svg>
);
export const TiktokIcon = (p: IconProps) => (
  <svg {...base} {...p}><path fill="currentColor" d="M16.6 2h-3.3v13.3a2.8 2.8 0 1 1-2.8-2.8c.3 0 .6 0 .9.1V9.2a6.2 6.2 0 1 0 5.2 6.1V8.6a8 8 0 0 0 4.4 1.3V6.6a4.5 4.5 0 0 1-4.4-4.6z" /></svg>
);

export const socialMeta: Record<SocialKey, { label: string; Icon: (p: IconProps) => React.JSX.Element }> = {
  facebook: { label: 'Facebook', Icon: FacebookIcon },
  instagram: { label: 'Instagram', Icon: InstagramIcon },
  youtube: { label: 'YouTube', Icon: YoutubeIcon },
  tiktok: { label: 'TikTok', Icon: TiktokIcon },
};
