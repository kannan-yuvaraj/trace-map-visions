import { motion, AnimatePresence } from "framer-motion";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import { mockHeatmapPoints, mockSilentRegions, SilenceType } from "@/data/mockData";
import { useState } from "react";
import { EyeOff, Eye } from "lucide-react";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const silenceStyles: Record<SilenceType, { color: string; strokeColor: string; bgClass: string; icon: string }> = {
  Immune: {
    color: "rgba(34, 197, 94, 0.35)",
    strokeColor: "rgba(34, 197, 94, 0.6)",
    bgClass: "bg-neon-green/20 text-neon-green",
    icon: "🛡",
  },
  Skeptical: {
    color: "rgba(96, 165, 250, 0.3)",
    strokeColor: "rgba(96, 165, 250, 0.6)",
    bgClass: "bg-neon-blue/20 text-neon-blue",
    icon: "🔍",
  },
  Saturated: {
    color: "rgba(234, 179, 8, 0.25)",
    strokeColor: "rgba(234, 179, 8, 0.5)",
    bgClass: "bg-yellow-500/20 text-yellow-400",
    icon: "💤",
  },
  Suppressed: {
    color: "rgba(168, 85, 247, 0.3)",
    strokeColor: "rgba(168, 85, 247, 0.6)",
    bgClass: "bg-neon-purple/20 text-neon-purple",
    icon: "🚫",
  },
};

const HeatmapView = () => {
  const [tooltip, setTooltip] = useState<{
    label: string;
    detail: string;
    type?: string;
    intensity?: number;
  } | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [showGhostLayer, setShowGhostLayer] = useState(true);

  const origin = mockHeatmapPoints.reduce((a, b) => (a.intensity > b.intensity ? a : b));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="glass-panel p-4 relative overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
          Global Spread Heatmap
        </h3>
        <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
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
          <span className="text-muted-foreground/40">|</span>
          <button
            onClick={() => setShowGhostLayer(!showGhostLayer)}
            className={`flex items-center gap-1.5 px-2 py-1 rounded-md font-mono transition-all ${
              showGhostLayer
                ? "bg-neon-purple/15 text-neon-purple border border-neon-purple/30"
                : "hover:bg-muted/50 border border-transparent"
            }`}
          >
            {showGhostLayer ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
            Silence Layer
          </button>
        </div>
      </div>

      {/* Ghost layer legend */}
      <AnimatePresence>
        {showGhostLayer && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-wrap items-center gap-3 mb-3 text-xs overflow-hidden"
          >
            <span className="text-muted-foreground font-mono text-[10px] uppercase tracking-wider">Silence:</span>
            {(Object.entries(silenceStyles) as [SilenceType, typeof silenceStyles[SilenceType]][]).map(([type, style]) => (
              <span key={type} className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono ${style.bgClass}`}>
                {style.icon} {type}
              </span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="absolute z-20 glass-panel px-3 py-2 text-xs pointer-events-none max-w-[220px]"
          style={{ left: tooltipPos.x + 10, top: tooltipPos.y - 50 }}
        >
          <div className="font-bold text-foreground">{tooltip.label}</div>
          <div className="text-muted-foreground">{tooltip.detail}</div>
          {tooltip.type && (
            <div className={`mt-1 text-[10px] font-mono ${silenceStyles[tooltip.type as SilenceType]?.bgClass} inline-block px-1.5 py-0.5 rounded`}>
              {silenceStyles[tooltip.type as SilenceType]?.icon} {tooltip.type}
            </div>
          )}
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

          {/* Spread points */}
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
                key={`spread-${i}`}
                coordinates={[point.lng, point.lat]}
                onMouseEnter={(e) => {
                  setTooltip({
                    label: point.label,
                    detail: `${point.platform} · Intensity: ${(point.intensity * 100).toFixed(0)}%`,
                  });
                  setTooltipPos({ x: e.clientX, y: e.clientY });
                }}
                onMouseMove={(e) => setTooltipPos({ x: e.clientX, y: e.clientY })}
                onMouseLeave={() => setTooltip(null)}
              >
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
                <circle
                  r={point.intensity * 14}
                  fill={isOrigin ? "rgba(96, 165, 250, 0.15)" : color.replace(/[\d.]+\)$/, "0.15)")}
                  className="animate-pulse-glow"
                />
                <circle
                  r={isOrigin ? 5 : point.intensity * 4 + 2}
                  fill={isOrigin ? "hsl(217, 91%, 60%)" : color}
                  stroke={isOrigin ? "hsl(217, 91%, 75%)" : "none"}
                  strokeWidth={isOrigin ? 2 : 0}
                  style={{ cursor: "pointer" }}
                />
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

          {/* Ghost / Silence layer */}
          {showGhostLayer &&
            mockSilentRegions.map((region, i) => {
              const style = silenceStyles[region.type];
              return (
                <Marker
                  key={`silence-${i}`}
                  coordinates={[region.lng, region.lat]}
                  onMouseEnter={(e) => {
                    setTooltip({
                      label: region.label,
                      detail: region.description,
                      type: region.type,
                    });
                    setTooltipPos({ x: e.clientX, y: e.clientY });
                  }}
                  onMouseMove={(e) => setTooltipPos({ x: e.clientX, y: e.clientY })}
                  onMouseLeave={() => setTooltip(null)}
                >
                  {/* Outer ghost ring — slow breathe */}
                  <circle
                    r={region.radius + 6}
                    fill="none"
                    stroke={style.strokeColor}
                    strokeWidth={0.8}
                    strokeDasharray="3 3"
                    opacity={0.4}
                  >
                    <animate attributeName="r" values={`${region.radius + 4};${region.radius + 9};${region.radius + 4}`} dur="3s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.3;0.6;0.3" dur="3s" repeatCount="indefinite" />
                  </circle>

                  {/* Ghost fill — pulsing */}
                  <circle
                    r={region.radius}
                    fill={style.color}
                    stroke={style.strokeColor}
                    strokeWidth={1}
                    style={{ cursor: "pointer" }}
                  >
                    <animate attributeName="opacity" values="0.2;0.5;0.2" dur="4s" repeatCount="indefinite" />
                  </circle>

                  {/* Inner void dot */}
                  <circle r={2.5} fill="none" stroke={style.strokeColor} strokeWidth={1.5} opacity={0.7} />

                  {/* Label */}
                  <text
                    y={-region.radius - 5}
                    textAnchor="middle"
                    fill={style.strokeColor}
                    fontSize={7}
                    fontFamily="JetBrains Mono"
                    fontWeight={600}
                    opacity={0.8}
                  >
                    {style.icon} {region.type.toUpperCase()}
                  </text>
                </Marker>
              );
            })}
        </ComposableMap>
      </div>
    </motion.div>
  );
};

export default HeatmapView;
