import type { ReactNode } from 'react';
import './Layout.css';

interface StackProps {
  children: ReactNode;
  direction?: 'row' | 'col';
  align?: 'start' | 'center' | 'stretch';
  justify?: 'start' | 'center' | 'between';
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  wrap?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const Stack = ({
  children,
  direction = 'col',
  align = 'start',
  justify = 'start',
  gap = 'md',
  wrap = false,
  className = '',
  style
}: StackProps) => {
  const classes = [
    'oex-stack',
    `oex-stack--${direction}`,
    `oex-stack--align-${align}`,
    `oex-stack--justify-${justify}`,
    `oex-stack--gap-${gap}`,
    wrap ? 'oex-stack--wrap' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} style={style}>
      {children}
    </div>
  );
};
