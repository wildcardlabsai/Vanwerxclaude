import '../styles/stripes.css';

/** The silver / red / yellow VANWERX racing stripes. Position with className. */
export function RacingStripes({ className = '' }: { className?: string }) {
  return (
    <div className={`stripes ${className}`} aria-hidden="true">
      <span className="stripes__silver" />
      <span className="stripes__red" />
      <span className="stripes__yellow" />
    </div>
  );
}
