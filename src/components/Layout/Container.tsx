import type { ReactNode } from 'react';
import './Layout.css';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Container = ({ children, className = '', style }: ContainerProps) => {
  return (
    <div className={`oex-container ${className}`} style={style}>
      {children}
    </div>
  );
};
