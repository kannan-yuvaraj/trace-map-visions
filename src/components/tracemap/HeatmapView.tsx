import { motion } from "framer-motion";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import { mockHeatmapPoints } from "@/data/mockData";
import { useState } from "react";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const HeatmapView = () => {
  const [tooltip, setTooltip] = useState<{ label: string; platform: string; intensity: number } | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  // Find origin (highest intensity)
  const origin = mockHeatmapPoints.reduce((a, b) => (a.intensity > b.intensity ? a : b));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="glass-panel p-4 relative overflow-hidden"
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
          Global Spread Heatmap
        </h3>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-yellow-400" /> Low
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-orange-500" /> Medium
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-500" /> High
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-neon-blue ring-2 ring-neon-blue/50" /> Origin
          </span>
        </div>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="absolute z-20 glass-panel px-3 py-2 text-xs pointer-events-none"
          style={{ left: tooltipPos.x + 10, top: tooltipPos.y - 40 }}
        >
          <div className="font-bold text-foreground">{tooltip.label}</div>
          <div className="text-muted-foreground">{tooltip.platform} · Intensity: {(tooltip.intensity * 100).toFixed(0)}%</div>
        </div>
      )}

      <div className="relative">
        <ComposableMap
          projectionConfig={{ scale: 147, center: [0, 20] }}
          style={{ width: "100%", height: "auto" }}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="hsl(222, 30%, 12%)"
                  stroke="hsl(222, 30%, 20%)"
                  strokeWidth={0.5}
                  style={{
                    default: { outline: "none" },
                    hover: { fill: "hsl(222, 30%, 16%)", outline: "none" },
                    pressed: { outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>

          {mockHeatmapPoints.map((point, i) => {
            const isOrigin = point === origin;
            const color =
              point.intensity > 0.8
                ? "rgba(239, 68, 68, 0.9)"
                : point.intensity > 0.6
                ? "rgba(249, 115, 22, 0.8)"
                : point.intensity > 0.4
                ? "rgba(234, 179, 8, 0.7)"
                : "rgba(234, 179, 8, 0.5)";

            return (
              <Marker
                key={i}
                coordinates={[point.lng, point.lat]}
                onMouseEnter={(e) => {
                  setTooltip({ label: point.label, platform: point.platform, intensity: point.intensity });
                  setTooltipPos({ x: e.clientX, y: e.clientY });
                }}
                onMouseMove={(e) => {
                  setTooltipPos({ x: e.clientX, y: e.clientY });
                }}
                onMouseLeave={() => setTooltip(null)}
              >
                {/* Pulse ring for origin */}
                {isOrigin && (
                  <>
                    <circle r={18} fill="none" stroke="hsl(217, 91%, 60%)" strokeWidth={1.5} opacity={0.4}>
                      <animate attributeName="r" from="10" to="25" dur="2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" from="0.6" to="0" dur="2s" repeatCount="indefinite" />
                    </circle>
                    <circle r={12} fill="none" stroke="hsl(217, 91%, 60%)" strokeWidth={1} opacity={0.3}>
                      <animate attributeName="r" from="8" to="20" dur="2s" begin="0.5s" repeatCount="indefinite" />
                      <animate attributeName="opacity" from="0.5" to="0" dur="2s" begin="0.5s" repeatCount="indefinite" />
                    </circle>
                  </>
                )}

                {/* Glow */}
                <circle
                  r={point.intensity * 14}
                  fill={isOrigin ? "rgba(96, 165, 250, 0.15)" : color.replace(/[\d.]+\)$/, "0.15)")}
                  className="animate-pulse-glow"
                />

                {/* Core dot */}
                <circle
                  r={isOrigin ? 5 : point.intensity * 4 + 2}
                  fill={isOrigin ? "hsl(217, 91%, 60%)" : color}
                  stroke={isOrigin ? "hsl(217, 91%, 75%)" : "none"}
                  strokeWidth={isOrigin ? 2 : 0}
                  style={{ cursor: "pointer" }}
                />

                {/* Origin label */}
                {isOrigin && (
                  <text
                    y={-14}
                    textAnchor="middle"
                    fill="hsl(217, 91%, 70%)"
                    fontSize={8}
                    fontFamily="JetBrains Mono"
                    fontWeight={700}
                  >
                    ▲ ORIGIN
                  </text>
                )}
              </Marker>
            );
          })}
        </ComposableMap>
      </div>
    </motion.div>
  );
};

export default HeatmapView;
