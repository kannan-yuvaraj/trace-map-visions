import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { mockNetworkNodes, mockNetworkLinks, mockNetworkEvents } from "@/data/mockData";
import { Activity, Zap } from "lucide-react";

interface SimNode {
  id: string;
  label: string;
  platform: string;
  size: number;
  tier: number;
  followers?: string;
  timestamp?: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  revealed: boolean;
  revealProgress: number;
  pulsePhase: number;
}

interface Particle {
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  progress: number;
  speed: number;
  color: string;
  size: number;
  linkType: string;
}

const platformColors: Record<string, { fill: string; glow: string; ring: string }> = {
  Blog:      { fill: "#ef4444", glow: "rgba(239,68,68,0.25)",  ring: "rgba(239,68,68,0.5)" },
  Reddit:    { fill: "#f97316", glow: "rgba(249,115,22,0.2)",  ring: "rgba(249,115,22,0.45)" },
  YouTube:   { fill: "#dc2626", glow: "rgba(220,38,38,0.2)",   ring: "rgba(220,38,38,0.45)" },
  Twitter:   { fill: "#3b82f6", glow: "rgba(59,130,246,0.25)", ring: "rgba(59,130,246,0.5)" },
  News:      { fill: "#a855f7", glow: "rgba(168,85,247,0.2)",  ring: "rgba(168,85,247,0.45)" },
  Facebook:  { fill: "#6366f1", glow: "rgba(99,102,241,0.2)",  ring: "rgba(99,102,241,0.4)" },
  Telegram:  { fill: "#0ea5e9", glow: "rgba(14,165,233,0.2)",  ring: "rgba(14,165,233,0.45)" },
  Podcast:   { fill: "#10b981", glow: "rgba(16,185,129,0.2)",  ring: "rgba(16,185,129,0.45)" },
};

const linkTypeColors: Record<string, { line: string; particle: string }> = {
  seed:    { line: "rgba(239,68,68,0.5)",   particle: "rgba(239,68,68,0.9)" },
  amplify: { line: "rgba(234,179,8,0.35)",  particle: "rgba(234,179,8,0.9)" },
  launder: { line: "rgba(168,85,247,0.4)",  particle: "rgba(168,85,247,0.9)" },
  organic: { line: "rgba(148,163,184,0.15)",particle: "rgba(148,163,184,0.6)" },
};

const platformIcons: Record<string, string> = {
  Blog: "✎", Reddit: "◉", YouTube: "▶", Twitter: "𝕏",
  News: "📰", Facebook: "f", Telegram: "✈", Podcast: "🎙",
};

const NetworkGraph = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<SimNode[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const animRef = useRef<number>(0);
  const frameRef = useRef(0);
  const hoveredRef = useRef<string | null>(null);

  const [hoveredNode, setHoveredNode] = useState<SimNode | null>(null);
  const [hoveredPos, setHoveredPos] = useState({ x: 0, y: 0 });
  const [feedIndex, setFeedIndex] = useState(0);
  const [visibleEvents, setVisibleEvents] = useState<typeof mockNetworkEvents>([]);

  // Dynamic feed
  useEffect(() => {
    if (feedIndex >= mockNetworkEvents.length) return;
    const timer = setTimeout(() => {
      setVisibleEvents((prev) => [mockNetworkEvents[feedIndex], ...prev].slice(0, 8));
      setFeedIndex((i) => i + 1);
    }, 1800);
    return () => clearTimeout(timer);
  }, [feedIndex]);

  // Spawn particles continuously
  const spawnParticles = useCallback((nodes: SimNode[]) => {
    const getNode = (id: string) => nodes.find((n) => n.id === id);
    mockNetworkLinks.forEach((link) => {
      if (Math.random() > 0.03) return;
      const s = getNode(link.source);
      const t = getNode(link.target);
      if (!s?.revealed || !t?.revealed) return;
      const lc = linkTypeColors[link.type] || linkTypeColors.organic;
      particlesRef.current.push({
        sx: s.x, sy: s.y, tx: t.x, ty: t.y,
        progress: 0,
        speed: 0.008 + Math.random() * 0.012,
        color: lc.particle,
        size: link.type === "seed" ? 3 : link.type === "launder" ? 2.5 : 2,
        linkType: link.type,
      });
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvasWrapRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = container.clientWidth;
    const h = 520;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.scale(dpr, dpr);

    // Layout: radial tiers from center
    const cx = w / 2;
    const cy = h / 2;
    const tierRadii = [0, 130, 210, 280];

    const tierCounts: Record<number, number> = {};
    const tierIdx: Record<number, number> = {};
    mockNetworkNodes.forEach((n) => {
      tierCounts[n.tier] = (tierCounts[n.tier] || 0) + 1;
      tierIdx[n.tier] = 0;
    });

    const nodes: SimNode[] = mockNetworkNodes.map((n) => {
      const count = tierCounts[n.tier];
      const idx = tierIdx[n.tier]++;
      const angleOffset = n.tier * 0.4; // Stagger tiers
      const angle = (idx / count) * Math.PI * 2 + angleOffset;
      const r = tierRadii[n.tier] || 200;
      return {
        ...n,
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r,
        vx: 0, vy: 0,
        revealed: n.tier === 0,
        revealProgress: n.tier === 0 ? 1 : 0,
        pulsePhase: Math.random() * Math.PI * 2,
      };
    });
    nodesRef.current = nodes;
    particlesRef.current = [];

    const getNode = (id: string) => nodes.find((n) => n.id === id)!;

    // Reveal nodes progressively by tier
    let revealTimer = 0;
    const revealDelay = [0, 40, 100, 170];

    // Force simulation (gentle)
    const simulate = () => {
      const repulsion = 800;
      const damping = 0.9;

      for (let i = 0; i < nodes.length; i++) {
        if (!nodes[i].revealed) continue;
        for (let j = i + 1; j < nodes.length; j++) {
          if (!nodes[j].revealed) continue;
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          if (dist > 200) continue;
          const f = repulsion / (dist * dist);
          nodes[i].vx += (dx / dist) * f * 0.3;
          nodes[i].vy += (dy / dist) * f * 0.3;
          nodes[j].vx -= (dx / dist) * f * 0.3;
          nodes[j].vy -= (dy / dist) * f * 0.3;
        }
      }

      mockNetworkLinks.forEach((link) => {
        const s = getNode(link.source);
        const t = getNode(link.target);
        if (!s.revealed || !t.revealed) return;
        const dx = t.x - s.x;
        const dy = t.y - s.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const ideal = 100 + (s.tier + t.tier) * 15;
        const f = (dist - ideal) * 0.003;
        s.vx += (dx / dist) * f;
        s.vy += (dy / dist) * f;
        t.vx -= (dx / dist) * f;
        t.vy -= (dy / dist) * f;
      });

      nodes.forEach((n) => {
        if (!n.revealed) return;
        // Pull toward tier ring
        const angle = Math.atan2(n.y - cy, n.x - cx);
        const r = tierRadii[n.tier];
        const targetX = cx + Math.cos(angle) * r;
        const targetY = cy + Math.sin(angle) * r;
        n.vx += (targetX - n.x) * 0.002;
        n.vy += (targetY - n.y) * 0.002;
        n.vx *= damping;
        n.vy *= damping;
        n.x += n.vx;
        n.y += n.vy;
        n.x = Math.max(50, Math.min(w - 50, n.x));
        n.y = Math.max(50, Math.min(h - 50, n.y));
      });
    };

    const drawLink = (s: SimNode, t: SimNode, link: typeof mockNetworkLinks[0], frame: number) => {
      if (!s.revealed || !t.revealed) return;
      const lc = linkTypeColors[link.type] || linkTypeColors.organic;
      const isHovered = hoveredRef.current === s.id || hoveredRef.current === t.id;
      const alpha = isHovered ? 1.5 : 1;

      // Curved link
      const mx = (s.x + t.x) / 2;
      const my = (s.y + t.y) / 2;
      const dx = t.x - s.x;
      const dy = t.y - s.y;
      const offset = link.type === "launder" ? 20 : link.type === "seed" ? -15 : 8;
      const cpx = mx + (-dy / Math.sqrt(dx * dx + dy * dy)) * offset;
      const cpy = my + (dx / Math.sqrt(dx * dx + dy * dy)) * offset;

      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.quadraticCurveTo(cpx, cpy, t.x, t.y);

      const lineAlpha = parseFloat(lc.line.match(/[\d.]+\)$/)?.[0] || "0.2") * alpha;
      ctx.strokeStyle = lc.line.replace(/[\d.]+\)$/, `${Math.min(lineAlpha, 0.8)})`);
      ctx.lineWidth = link.type === "seed" ? 2.5 : link.type === "launder" ? 2 : 1.2;

      if (link.type === "launder") {
        ctx.setLineDash([6, 4]);
      } else {
        ctx.setLineDash([]);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Arrow at target
      const angle = Math.atan2(t.y - cpy, t.x - cpx);
      const arrowSize = 6;
      const nodeR = t.size / 2.8;
      const ax = t.x - Math.cos(angle) * (nodeR + 4);
      const ay = t.y - Math.sin(angle) * (nodeR + 4);

      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(ax - Math.cos(angle - 0.4) * arrowSize, ay - Math.sin(angle - 0.4) * arrowSize);
      ctx.lineTo(ax - Math.cos(angle + 0.4) * arrowSize, ay - Math.sin(angle + 0.4) * arrowSize);
      ctx.closePath();
      ctx.fillStyle = lc.line.replace(/[\d.]+\)$/, `${Math.min(lineAlpha + 0.1, 0.9)})`);
      ctx.fill();
    };

    const drawNode = (node: SimNode, frame: number) => {
      if (!node.revealed) return;
      const p = node.revealProgress;
      const pc = platformColors[node.platform] || platformColors.Blog;
      const isOrigin = node.id === "origin";
      const isHov = hoveredRef.current === node.id;
      const isConnected = hoveredRef.current
        ? mockNetworkLinks.some(
            (l) =>
              (l.source === hoveredRef.current && l.target === node.id) ||
              (l.target === hoveredRef.current && l.source === node.id) ||
              hoveredRef.current === node.id
          )
        : true;

      const dimmed = hoveredRef.current && !isConnected ? 0.25 : 1;
      const radius = (node.size / 2.8) * p * (isHov ? 1.15 : 1);
      const pulse = Math.sin(frame * 0.04 + node.pulsePhase) * 0.5 + 0.5;

      ctx.globalAlpha = dimmed;

      // Outer glow
      const glowR = radius + 10 + pulse * 6;
      const gradient = ctx.createRadialGradient(node.x, node.y, radius, node.x, node.y, glowR);
      gradient.addColorStop(0, pc.glow);
      gradient.addColorStop(1, "rgba(0,0,0,0)");
      ctx.beginPath();
      ctx.arc(node.x, node.y, glowR, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Origin pulsing rings
      if (isOrigin) {
        for (let r = 0; r < 2; r++) {
          const ringR = radius + 8 + ((frame * 0.5 + r * 30) % 40);
          const ringAlpha = 1 - ((frame * 0.5 + r * 30) % 40) / 40;
          ctx.beginPath();
          ctx.arc(node.x, node.y, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(239,68,68,${ringAlpha * 0.4})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      // Main circle with gradient fill
      const nodeGrad = ctx.createRadialGradient(
        node.x - radius * 0.3, node.y - radius * 0.3, 0,
        node.x, node.y, radius
      );
      nodeGrad.addColorStop(0, pc.fill + "ee");
      nodeGrad.addColorStop(1, pc.fill + "88");
      ctx.beginPath();
      ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = nodeGrad;
      ctx.fill();

      // Ring
      ctx.strokeStyle = isHov ? pc.fill : pc.ring;
      ctx.lineWidth = isHov ? 2.5 : 1.5;
      ctx.stroke();

      // Platform icon
      ctx.font = `${Math.max(9, radius * 0.7)}px sans-serif`;
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(platformIcons[node.platform] || "●", node.x, node.y);

      // Label
      ctx.font = `${isOrigin ? "bold " : ""}${isOrigin ? 10 : 9}px "JetBrains Mono", monospace`;
      ctx.fillStyle = isHov ? "rgba(255,255,255,0.95)" : `rgba(226,232,240,${0.6 * dimmed})`;
      ctx.textBaseline = "top";
      ctx.fillText(node.label, node.x, node.y + radius + 6);

      // Tier / type badge for origin
      if (isOrigin) {
        ctx.font = "bold 8px 'JetBrains Mono', monospace";
        ctx.fillStyle = "#ef4444";
        ctx.textBaseline = "bottom";
        ctx.fillText("⚑ ORIGIN SOURCE", node.x, node.y - radius - 6);
      }

      ctx.globalAlpha = 1;
    };

    const drawParticles = () => {
      particlesRef.current = particlesRef.current.filter((p) => p.progress < 1);
      particlesRef.current.forEach((p) => {
        p.progress += p.speed;
        const t = p.progress;
        const x = p.sx + (p.tx - p.sx) * t;
        const y = p.sy + (p.ty - p.sy) * t;

        // Trail
        const trail = 3;
        for (let i = 0; i < trail; i++) {
          const tt = Math.max(0, t - i * 0.03);
          const tx = p.sx + (p.tx - p.sx) * tt;
          const ty = p.sy + (p.ty - p.sy) * tt;
          ctx.beginPath();
          ctx.arc(tx, ty, p.size * (1 - i * 0.25), 0, Math.PI * 2);
          ctx.fillStyle = p.color.replace(/[\d.]+\)$/, `${0.9 - i * 0.3})`);
          ctx.fill();
        }

        // Core glow
        ctx.beginPath();
        ctx.arc(x, y, p.size + 2, 0, Math.PI * 2);
        ctx.fillStyle = p.color.replace(/[\d.]+\)$/, "0.15)");
        ctx.fill();
      });
    };

    const draw = () => {
      const frame = frameRef.current++;

      // Progressive reveal
      revealTimer++;
      nodes.forEach((n) => {
        if (!n.revealed && revealTimer > revealDelay[n.tier]) {
          n.revealed = true;
        }
        if (n.revealed && n.revealProgress < 1) {
          n.revealProgress = Math.min(1, n.revealProgress + 0.03);
        }
      });

      if (frame < 400) simulate();
      spawnParticles(nodes);

      ctx.clearRect(0, 0, w, h);

      // Subtle grid
      ctx.strokeStyle = "rgba(148,163,184,0.03)";
      ctx.lineWidth = 0.5;
      for (let i = 0; i < w; i += 40) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
      }
      for (let i = 0; i < h; i += 40) {
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke();
      }

      // Tier rings (subtle)
      tierRadii.forEach((r, i) => {
        if (r === 0) return;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(148,163,184,${0.04 + i * 0.01})`;
        ctx.lineWidth = 0.5;
        ctx.setLineDash([4, 8]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Links
      mockNetworkLinks.forEach((link) => {
        drawLink(getNode(link.source), getNode(link.target), link, frame);
      });

      // Particles
      drawParticles();

      // Nodes (back to front by tier)
      [...nodes].sort((a, b) => b.tier - a.tier).forEach((n) => drawNode(n, frame));

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    // Mouse interaction
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = (e.clientX - rect.left);
      const my = (e.clientY - rect.top);
      let found: SimNode | null = null;
      nodes.forEach((n) => {
        if (!n.revealed) return;
        const dist = Math.sqrt((n.x - mx) ** 2 + (n.y - my) ** 2);
        if (dist < n.size / 2 + 8) found = n;
      });
      hoveredRef.current = found?.id || null;
      setHoveredNode(found);
      if (found) setHoveredPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      canvas.style.cursor = found ? "pointer" : "default";
    };

    const handleMouseLeave = () => {
      hoveredRef.current = null;
      setHoveredNode(null);
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animRef.current);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [spawnParticles]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="glass-panel p-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
          Propagation Network
        </h3>
        <div className="flex gap-3 text-xs flex-wrap">
          {Object.entries(platformColors).map(([k, v]) => (
            <span key={k} className="flex items-center gap-1 text-muted-foreground">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: v.fill }} />
              {k}
            </span>
          ))}
        </div>
      </div>

      {/* Link type legend */}
      <div className="flex gap-4 mb-3 text-[10px] font-mono text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-0.5 bg-destructive rounded" /> Seed
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-0.5 rounded" style={{ backgroundColor: "rgb(234,179,8)" }} /> Amplify
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-0.5 rounded border border-neon-purple/50" style={{ borderStyle: "dashed" }} /> Launder
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-0.5 bg-muted-foreground/30 rounded" /> Organic
        </span>
      </div>

      <div className="flex gap-4" ref={containerRef}>
        {/* Canvas */}
        <div className="flex-1 relative" ref={canvasWrapRef}>
          <canvas ref={canvasRef} className="w-full rounded-lg" />

          {/* Hover tooltip */}
          <AnimatePresence>
            {hoveredNode && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 5 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute z-20 glass-panel px-4 py-3 pointer-events-none max-w-[220px]"
                style={{ left: Math.min(hoveredPos.x + 15, 500), top: hoveredPos.y - 80 }}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: platformColors[hoveredNode.platform]?.fill }}
                  />
                  <span className="text-xs font-bold text-foreground">{hoveredNode.label}</span>
                </div>
                <div className="space-y-1 text-[10px] font-mono text-muted-foreground">
                  <div>Platform: <span className="text-foreground">{hoveredNode.platform}</span></div>
                  {hoveredNode.followers && (
                    <div>Followers: <span className="text-foreground">{hoveredNode.followers}</span></div>
                  )}
                  {hoveredNode.timestamp && (
                    <div>First seen: <span className="neon-text-cyan">{hoveredNode.timestamp}</span></div>
                  )}
                  <div>Tier: <span className="text-foreground">
                    {hoveredNode.tier === 0 ? "Origin" : hoveredNode.tier === 1 ? "1st Hop" : hoveredNode.tier === 2 ? "2nd Hop" : "Leaf"}
                  </span></div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Live Feed Panel */}
        <div className="w-64 flex-shrink-0 glass-panel p-3 hidden lg:block">
          <div className="flex items-center gap-2 mb-3">
            <Activity className="w-3.5 h-3.5 text-neon-green" />
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
              Live Propagation Feed
            </span>
          </div>
          <div className="space-y-0 max-h-[460px] overflow-y-auto pr-1">
            <AnimatePresence initial={false}>
              {visibleEvents.map((ev, i) => (
                <motion.div
                  key={`${ev.time}-${ev.source}-${i}`}
                  initial={{ opacity: 0, x: 20, height: 0 }}
                  animate={{ opacity: 1, x: 0, height: "auto" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="border-l-2 border-border pl-3 py-2 relative"
                >
                  <div className="absolute -left-[5px] top-3 w-2 h-2 rounded-full bg-neon-green" />
                  <div className="text-[10px] font-mono text-muted-foreground mb-0.5 flex items-center gap-1.5">
                    <Zap className="w-2.5 h-2.5 text-neon-green" />
                    T+{ev.time}
                  </div>
                  <div className="text-[11px] text-foreground leading-snug">
                    <span className="text-neon-blue">{ev.source}</span>
                    {" → "}
                    <span className="neon-text-purple">{ev.target}</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{ev.action}</div>
                </motion.div>
              ))}
            </AnimatePresence>
            {visibleEvents.length === 0 && (
              <div className="text-[10px] text-muted-foreground font-mono animate-pulse py-4 text-center">
                Listening for propagation events...
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default NetworkGraph;
