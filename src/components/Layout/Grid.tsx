import type { ReactNode } from 'react';
import './Layout.css';

interface GridProps {
  children: ReactNode;
  cols?: 1 | 2 | 3 | 4;
  gap?: 'md' | 'lg' | 'xl';
  className?: string;
}

export const Grid = ({ children, cols = 1, gap = 'md', className = '' }: GridProps) => {
  return (
    <div className={`oex-grid oex-grid--cols-${cols} oex-grid--gap-${gap} ${className}`}>
      {children}
    </div>
  );
};
