import type { CSSProperties } from 'react';

const beams = [
  { x: '12%', delay: '0s', duration: '8s' },
  { x: '27%', delay: '-1.5s', duration: '10s' },
  { x: '46%', delay: '-3s', duration: '9s' },
  { x: '68%', delay: '-2.2s', duration: '11s' },
  { x: '86%', delay: '-4s', duration: '8.5s' }
];

export default function BackgroundBeams() {
  return (
    <div className="aceternity-beams" aria-hidden="true">
      {beams.map((beam) => (
        <span
          key={`${beam.x}-${beam.delay}`}
          className="aceternity-beam"
          style={{
            '--beam-x': beam.x,
            '--beam-delay': beam.delay,
            '--beam-duration': beam.duration
          } as CSSProperties}
        />
      ))}
    </div>
  );
}
