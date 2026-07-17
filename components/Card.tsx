'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  animate?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, hoverEffect = true, animate = true, ...props }, ref) => {
    const Component = (animate ? motion.div : 'div') as React.ElementType;
    
    const animationProps = animate
      ? {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-40px' },
          transition: { duration: 0.4, ease: 'easeOut' },
          ...(hoverEffect ? { whileHover: { y: -4, transition: { duration: 0.2 } } } : {}),
        }
      : {};

    return (
      <Component
        ref={ref}
        className={cn(
          'relative rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-xs transition-shadow duration-300',
          hoverEffect && 'hover:shadow-md hover:border-neutral-300/80',
          className
        )}
        {...animationProps}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Card.displayName = 'Card';

export const CardHeader = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('flex flex-col space-y-1.5 mb-4', className)} {...props}>
    {children}
  </div>
);

export const CardTitle = ({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={cn('font-sans font-semibold text-lg leading-tight text-neutral-900 tracking-tight', className)} {...props}>
    {children}
  </h3>
);

export const CardDescription = ({ className, children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn('text-sm text-neutral-500 font-sans leading-normal', className)} {...props}>
    {children}
  </p>
);

export const CardContent = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('font-sans text-neutral-700 leading-relaxed text-sm', className)} {...props}>
    {children}
  </div>
);

export const CardFooter = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('flex items-center mt-6 pt-4 border-t border-neutral-100', className)} {...props}>
    {children}
  </div>
);
