"use client";

import { useMemo, useState, useRef, useEffect, useCallback } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
} from "react-simple-maps";
import { useKitchen, MAX_STATES } from "@/app/context/kitchen-context";

const GEO_URL = "/india-states.geojson";

type GeoProperties = { st_nm: string; st_code: string };

function getStateName(geo: { properties?: Record<string, unknown> }) {
  return (geo.properties as GeoProperties | undefined)?.st_nm ?? "Unknown";
}

/** Larger responsive scale — prioritizes mobile readability */
function useMapScale() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(800);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const byWidth =
        w < 360 ? 680 : w < 480 ? 780 : w < 640 ? 880 : w < 900 ? 960 : 1040;
      const byHeight = h > 0 ? Math.min(byWidth, Math.floor(h * 1.05)) : byWidth;
      setScale(byHeight);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return { ref, scale };
}

export function IndiaMap() {
  const { selectedStates, toggleState } = useKitchen();
  const [hovered, setHovered] = useState<string | null>(null);
  const [pressed, setPressed] = useState<string | null>(null);
  const { ref, scale } = useMapScale();

  const projectionConfig = useMemo(
    () => ({
      center: [82.15, 22.4] as [number, number],
      scale,
    }),
    [scale],
  );

  const atMax = selectedStates.length >= MAX_STATES;

  const handleSelect = useCallback(
    (name: string) => {
      const isSelected = selectedStates.includes(name);
      if (!isSelected && atMax) return;
      toggleState(name);
    },
    [selectedStates, atMax, toggleState],
  );

  return (
    <div
      ref={ref}
      className="flex h-full min-h-[280px] w-full flex-1 touch-manipulation items-center justify-center p-2 sm:p-4"
    >
      <ComposableMap
        projection="geoMercator"
        projectionConfig={projectionConfig}
        width={800}
        height={1000}
        className="h-full w-full max-h-full"
        style={{ width: "100%", height: "100%", maxHeight: "100%" }}
      >
        <defs>
          <filter id="state-glow" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feFlood floodColor="var(--accent)" floodOpacity="0.55" result="color" />
            <feComposite in="color" in2="blur" operator="in" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const name = getStateName(geo);
              const isSelected = selectedStates.includes(name);
              const isHovered = hovered === name;
              const isPressed = pressed === name;
              const isActive = isSelected || isPressed;
              const isDimmed =
                selectedStates.length > 0 && !isSelected && !isHovered && !isPressed;

              const fill = isActive
                ? "var(--map-selected)"
                : isHovered
                  ? "var(--map-hover)"
                  : "var(--map-fill)";

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  tabIndex={0}
                  role="button"
                  aria-label={`${name}${isSelected ? ", selected" : ""}`}
                  aria-pressed={isSelected}
                  onMouseEnter={() => setHovered(name)}
                  onMouseLeave={() => {
                    setHovered(null);
                    setPressed(null);
                  }}
                  onFocus={() => setHovered(name)}
                  onBlur={() => {
                    setHovered(null);
                    setPressed(null);
                  }}
                  onMouseDown={() => setPressed(name)}
                  onMouseUp={() => setPressed(null)}
                  onTouchStart={() => setPressed(name)}
                  onTouchEnd={() => setPressed(null)}
                  onClick={() => handleSelect(name)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleSelect(name);
                    }
                  }}
                  style={{
                    default: {
                      fill,
                      stroke: isSelected
                        ? "var(--map-coast)"
                        : "var(--map-stroke)",
                      strokeWidth: isSelected ? 2.2 : 1.15,
                      outline: "none",
                      cursor: !isSelected && atMax ? "not-allowed" : "pointer",
                      opacity: isDimmed ? 0.42 : 1,
                      transition:
                        "fill 0.22s ease, stroke 0.22s ease, stroke-width 0.22s ease, opacity 0.22s ease, filter 0.22s ease",
                      filter: isSelected ? "url(#state-glow)" : "none",
                    },
                    hover: {
                      fill: isSelected
                        ? "var(--map-selected)"
                        : "var(--map-hover)",
                      stroke: "var(--map-stroke-strong)",
                      strokeWidth: isSelected ? 2.4 : 1.6,
                      outline: "none",
                      opacity: 1,
                      cursor: !isSelected && atMax ? "not-allowed" : "pointer",
                    },
                    pressed: {
                      fill: "var(--map-selected)",
                      stroke: "var(--map-coast)",
                      strokeWidth: 2.4,
                      outline: "none",
                      opacity: 1,
                      filter: "url(#state-glow)",
                    },
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>
    </div>
  );
}
