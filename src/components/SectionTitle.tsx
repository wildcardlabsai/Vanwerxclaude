import type { ReactNode } from 'react';

type Variant = 'center' | 'dash' | 'underline';

export function SectionTitle({
  children,
  variant = 'dash',
  light = false,
  as: Tag = 'h2',
  id,
}: {
  children: ReactNode;
  variant?: Variant;
  light?: boolean;
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
}) {
  return (
    <Tag id={id} className={`section-title section-title--${variant}${light ? ' section-title--light' : ''}`}>
      {children}
    </Tag>
  );
}
