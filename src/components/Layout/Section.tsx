import type { ReactNode } from 'react';
import './Layout.css';

interface SectionProps {
  children: ReactNode;
  variant?: 'default' | 'dark';
  className?: string;
  style?: React.CSSProperties;
}

export const Section = ({ children, variant = 'default', className = '', style }: SectionProps) => {
  const variantClass = variant === 'dark' ? 'oex-section--dark' : '';
  
  return (
    <section className={`oex-section ${variantClass} ${className}`} style={style}>
      {children}
    </section>
  );
};
