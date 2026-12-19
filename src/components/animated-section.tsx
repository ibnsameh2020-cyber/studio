
"use client";

import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';

export default function AnimatedSection({ children, style }: { children: React.ReactNode, style?: React.CSSProperties }) {
  // triggerOnce: true prevents elements from disappearing on scroll-up
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <div
      ref={ref}
      style={style}
      className={cn(
        "opacity-0 translate-y-4 transition-all duration-700 ease-out",
        inView && "opacity-100 translate-y-0"
      )}
    >
      {children}
    </div>
  );
}
