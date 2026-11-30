'use client';

import type { KeyboardAudit, Screenshot, TabStop } from '@a11y-lens/core';
import { useTranslations } from 'next-intl';
import { flagsOf } from './keyboard-flags';

const markerRadius = 20;

type Point = Readonly<{ x: number; y: number }>;

const markerPosition = (stop: TabStop, screenshot: Screenshot): Point => ({
  x: Math.min(Math.max(stop.box.x, markerRadius + 2), screenshot.width - markerRadius - 2),
  y: Math.min(Math.max(stop.box.y, markerRadius + 2), screenshot.height - markerRadius - 2),
});

const shorten = (from: Point, to: Point): readonly [Point, Point] | undefined => {
  const distance = Math.hypot(to.x - from.x, to.y - from.y);
  const gap = markerRadius + 4;
  if (distance < gap * 2) return undefined;
  const unit = { x: (to.x - from.x) / distance, y: (to.y - from.y) / distance };
  return [
    { x: from.x + unit.x * gap, y: from.y + unit.y * gap },
    { x: to.x - unit.x * (gap + 8), y: to.y - unit.y * (gap + 8) },
  ];
};

type KeyboardMapProps = { screenshot: Screenshot; keyboard: KeyboardAudit };

const Arrows = ({ points }: { points: readonly Point[] }) =>
  points.slice(1).map((point, position) => {
    const previous = points[position];
    const line = previous && shorten(previous, point);
    if (!line) return null;
    const path = `M${line[0].x} ${line[0].y}L${line[1].x} ${line[1].y}`;
    return (
      <g key={position}>
        <path d={path} stroke="#ffffff" strokeWidth="7" />
        <path d={path} stroke="#1f4fd8" strokeWidth="3" markerEnd="url(#focus-arrow)" />
      </g>
    );
  });

const Marker = ({ stop, point, problem }: { stop: TabStop; point: Point; problem: boolean }) => (
  <g data-stop={stop.index}>
    <rect
      x={stop.box.x}
      y={stop.box.y}
      width={stop.box.width}
      height={stop.box.height}
      fill="none"
      stroke={problem ? '#8c1212' : '#1f4fd8'}
      strokeWidth="3"
      strokeDasharray={problem ? '8 5' : 'none'}
    />
    {problem ? (
      <rect
        x={point.x - markerRadius}
        y={point.y - markerRadius}
        width={markerRadius * 2}
        height={markerRadius * 2}
        fill="#8c1212"
        stroke="#ffffff"
        strokeWidth="3"
      />
    ) : (
      <circle
        cx={point.x}
        cy={point.y}
        r={markerRadius}
        fill="#1f4fd8"
        stroke="#ffffff"
        strokeWidth="3"
      />
    )}
    <text
      x={point.x}
      y={point.y + 7}
      fill="#ffffff"
      fontSize={problem ? 18 : 20}
      fontWeight="700"
      textAnchor="middle"
    >
      {problem ? `${stop.index}!` : stop.index}
    </text>
  </g>
);

export const KeyboardMap = ({ screenshot, keyboard }: KeyboardMapProps) => {
  const translate = useTranslations('keyboard');
  const points = keyboard.stops.map((stop) => markerPosition(stop, screenshot));

  return (
    <figure className="m-0">
      <figcaption className="mb-3 flex flex-wrap gap-x-6 gap-y-2">
        <span className="font-bold">{translate('legend')}</span>
        <span className="inline-flex items-center gap-2">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="9" fill="#1f4fd8" stroke="#ffffff" strokeWidth="2" />
          </svg>
          {translate('legendOk')}
        </span>
        <span className="inline-flex items-center gap-2">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <rect width="20" height="20" fill="#8c1212" stroke="#ffffff" strokeWidth="2" />
          </svg>
          {translate('legendProblem')}
        </span>
      </figcaption>
      <div
        className="scroll-region max-h-[44rem]"
        role="region"
        aria-label={translate('mapRegion')}
        tabIndex={0}
      >
        <svg
          viewBox={`0 0 ${screenshot.width} ${screenshot.height}`}
          role="img"
          aria-label={translate('map')}
          className="block h-auto w-full min-w-[40rem]"
        >
          <defs>
            <marker
              id="focus-arrow"
              viewBox="0 0 10 10"
              refX="5"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M0 0L10 5L0 10Z" fill="#1f4fd8" />
            </marker>
          </defs>
          <image
            href={screenshot.dataUrl}
            width={screenshot.width}
            height={screenshot.height}
            opacity="0.72"
          />
          <Arrows points={points} />
          {keyboard.stops.map((stop, position) => {
            const point = points[position];
            return point ? (
              <Marker
                key={stop.index}
                stop={stop}
                point={point}
                problem={flagsOf(stop, keyboard).length > 0}
              />
            ) : null;
          })}
        </svg>
      </div>
    </figure>
  );
};
