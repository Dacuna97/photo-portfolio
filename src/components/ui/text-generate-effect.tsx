import type { CSSProperties } from 'react';

import { cn } from '../../lib/utils';

interface TextGenerateEffectProps {
  words: string;
  className?: string;
}

export default function TextGenerateEffect({ words, className }: TextGenerateEffectProps) {
  return (
    <h1 className={cn('text-generate', className)} aria-label={words}>
      {Array.from(words).map((char, index) => (
        <span
          key={`${char}-${index}`}
          style={{ '--char-index': index } as CSSProperties}
        >
          {char === ' ' ? '\u00a0' : char}
        </span>
      ))}
    </h1>
  );
}
