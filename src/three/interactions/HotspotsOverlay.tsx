import React from 'react';
import { Html } from '@react-three/drei';
import { FloorKey, HotspotItem } from '../../types/project';

interface HotspotsOverlayProps {
  hotspots: HotspotItem[];
  selectedFloor: FloorKey;
  activeHotspotId: string | null;
  onSelectHotspot: (hotspot: HotspotItem) => void;
  exploded: boolean;
}

export const HotspotsOverlay: React.FC<HotspotsOverlayProps> = ({
  hotspots,
  selectedFloor,
  activeHotspotId,
  onSelectHotspot,
  exploded,
}) => {
  const visibleHotspots = hotspots.filter(
    (h) => selectedFloor === 'all' || h.floor === selectedFloor
  );

  return (
    <group>
      {visibleHotspots.map((hs, index) => {
        const isActive = hs.id === activeHotspotId;
        const yOffset = exploded
          ? hs.floor === 'first'
            ? 2.4
            : hs.floor === 'terrace'
            ? 4.8
            : 0
          : 0;

        return (
          <Html
            key={hs.id}
            position={[hs.position[0], hs.position[1] + yOffset, hs.position[2]]}
            center
            zIndexRange={[20, 0]}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectHotspot(hs);
              }}
              aria-label={`Inspect ${hs.title}`}
              className={`group relative flex items-center justify-center w-7 h-7 rounded-full border transition-all duration-200 shadow-md ${
                isActive
                  ? 'bg-earth-terracotta text-ivory-50 border-ivory-50 scale-110'
                  : 'bg-charcoal-950/85 text-ivory-50 border-ivory-200/60 hover:bg-earth-terracotta hover:scale-110'
              }`}
            >
              <span className="text-[10px] font-mono font-medium">{index + 1}</span>
              <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute left-9 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-charcoal-950/95 text-ivory-50 text-[11px] font-sans whitespace-nowrap border border-ivory-200/20">
                {hs.title}
              </span>
            </button>
          </Html>
        );
      })}
    </group>
  );
};
