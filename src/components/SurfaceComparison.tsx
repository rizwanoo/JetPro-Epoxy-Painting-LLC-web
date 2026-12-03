import {MoveHorizontal} from 'lucide-react';
import {type ReactNode, useState} from 'react';

interface SurfaceComparisonProps {
  beforeSrc: string;
  beforeAlt: string;
  afterSrc?: string;
  afterAlt?: string;
  afterNode?: ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
}

export function SurfaceComparison({
  beforeSrc,
  beforeAlt,
  afterSrc,
  afterAlt = 'Finished metallic epoxy floor',
  afterNode,
  beforeLabel = 'Diamond-Ground Concrete Slab',
  afterLabel = 'Cobalt & Champagne Metallic Finish',
}: SurfaceComparisonProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="w-full select-none">
      <div className="relative w-full h-[52vh] min-h-[360px] max-h-[640px] overflow-hidden bg-[#EEF2F5]">
        {/* After layer (full width underneath) */}
        <div className="absolute inset-0 w-full h-full">
          {afterNode ? (
            afterNode
          ) : (
            <img
              src={afterSrc}
              alt={afterAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Before layer (clipped from right) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{clipPath: `inset(0 ${100 - position}% 0 0)`}}
        >
          <img
            src={beforeSrc}
            alt={beforeAlt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Hairline split divider */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_16px_rgba(23,33,45,0.45)] pointer-events-none"
          style={{left: `${position}%`}}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-[#FAF8F3] text-[#244D86] flex items-center justify-center shadow-lg">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>

        {/* Subtle edge captions */}
        <div className="absolute bottom-5 left-5 sm:left-8 bg-[#303A46]/85 backdrop-blur-sm px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.1em] uppercase text-[#FAF8F3]">
          {beforeLabel}
        </div>
        <div className="absolute bottom-5 right-5 sm:right-8 bg-[#244D86]/88 backdrop-blur-sm px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.1em] uppercase text-[#FAF8F3]">
          {afterLabel}
        </div>

        <input
          type="range"
          min={8}
          max={92}
          value={position}
          aria-label="Compare prepared concrete slab against finished metallic epoxy floor"
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#303A46]/70">
        <span>Drag across the surface to compare raw diamond-ground concrete with finished metallic resin</span>
        <span className="tabular-nums font-medium">{position}% / {100 - position}%</span>
      </div>
    </div>
  );
}
