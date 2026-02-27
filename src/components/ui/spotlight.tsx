import { useEffect, useRef, useState } from 'react';

import { cn } from '../../lib/utils';

type SpotlightProps = {
  className?: string;
};

export default function Spotlight({ className }: SpotlightProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0, visible: false });

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const root = rootRef.current;
      const parent = root?.parentElement;
      if (!root || !parent) {
        return;
      }

      const rect = parent.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (!inside) {
        setPosition((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }

      setPosition({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        visible: true
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      <div
        className="absolute h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-300"
        style={{
          left: position.x,
          top: position.y,
          opacity: position.visible ? 1 : 0,
          background:
            'radial-gradient(circle, rgb(17 17 17 / 0.15) 0%, rgb(17 17 17 / 0.07) 35%, rgb(17 17 17 / 0) 70%)'
        }}
      />
    </div>
  );
}
