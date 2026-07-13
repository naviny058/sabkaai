import React from 'react';
import { cn } from '../../lib/utils';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}
function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn('mx-auto max-w-6xl px-16 py-10', className)}>
      {children}
    </div>
  );
}

export default Container;
