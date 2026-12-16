import { settings, type SocialKey } from '../data/settings';
import { socialMeta } from './SocialIcons';
import '../styles/social.css';

/**
 * Social icons. Networks with a URL in settings.ts become real links;
 * networks without one are shown dimmed and are not clickable.
 */
export function SocialLinks({ className = '' }: { className?: string }) {
  const keys = Object.keys(settings.social) as SocialKey[];
  return (
    <ul className={`social ${className}`}>
      {keys.map((key) => {
        const url = settings.social[key];
        const { label, Icon } = socialMeta[key];
        return (
          <li key={key}>
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`VANWERX on ${label}`}>
                <Icon />
              </a>
            ) : (
              <span className="social__pending" title={`${label} coming soon`} aria-label={`${label} (coming soon)`} role="img">
                <Icon />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
