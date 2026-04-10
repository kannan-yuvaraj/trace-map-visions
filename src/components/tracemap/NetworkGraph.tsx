import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { mockNetworkNodes, mockNetworkLinks } from "@/data/mockData";

interface SimNode {
  id: string;
  label: string;
  platform: string;
  size: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const platformColors: Record<string, string> = {
  Blog: "#ef4444",
  Reddit: "#f97316",
  YouTube: "#ef4444",
  Twitter: "#3b82f6",
  News: "#a855f7",
  Facebook: "#6366f1",
};

const NetworkGraph = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const nodesRef = useRef<SimNode[]>([]);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = container.clientWidth;
    const h = 500;
    canvas.width = w * 2;
    canvas.height = h * 2;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.scale(2, 2);

    // Initialize nodes with positions
    const nodes: SimNode[] = mockNetworkNodes.map((n, i) => ({
      ...n,
      x: w / 2 + (Math.random() - 0.5) * 300,
      y: h / 2 + (Math.random() - 0.5) * 300,
      vx: 0,
      vy: 0,
    }));
    nodesRef.current = nodes;

    const getNode = (id: string) => nodes.find((n) => n.id === id)!;

    let frame = 0;

    const simulate = () => {
      // Simple force simulation
      const k = 0.01;
      const repulsion = 2000;
      const damping = 0.85;

      // Repulsion
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const f = repulsion / (dist * dist);
          const fx = (dx / dist) * f;
          const fy = (dy / dist) * f;
          nodes[i].vx += fx;
          nodes[i].vy += fy;
          nodes[j].vx -= fx;
          nodes[j].vy -= fy;
        }
      }

      // Attraction (links)
      mockNetworkLinks.forEach((link) => {
        const s = getNode(link.source);
        const t = getNode(link.target);
        const dx = t.x - s.x;
        const dy = t.y - s.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const f = (dist - 100) * k;
        s.vx += (dx / dist) * f;
        s.vy += (dy / dist) * f;
        t.vx -= (dx / dist) * f;
        t.vy -= (dy / dist) * f;
      });

      // Center gravity
      nodes.forEach((n) => {
        n.vx += (w / 2 - n.x) * 0.001;
        n.vy += (h / 2 - n.y) * 0.001;
        n.vx *= damping;
        n.vy *= damping;
        n.x += n.vx;
        n.y += n.vy;
        n.x = Math.max(30, Math.min(w - 30, n.x));
        n.y = Math.max(30, Math.min(h - 30, n.y));
      });
    };

    const draw = () => {
      frame++;
      if (frame < 200) simulate();

      ctx.clearRect(0, 0, w, h);

      // Draw links
      mockNetworkLinks.forEach((link) => {
        const s = getNode(link.source);
        const t = getNode(link.target);
        const isOriginLink = link.source === "origin" || link.target === "origin";
        
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(t.x, t.y);
        
        if (isOriginLink) {
          ctx.strokeStyle = `rgba(234, 179, 8, ${0.4 + Math.sin(frame * 0.05) * 0.2})`;
          ctx.lineWidth = 2;
        } else {
          ctx.strokeStyle = `rgba(148, 163, 184, ${0.15 * link.strength})`;
          ctx.lineWidth = 1;
        }
        ctx.stroke();

        // Animated particle along link
        if (frame % 3 === 0) {
          const t_param = ((frame * 0.01 * link.strength) % 1);
          const px = s.x + (t.x - s.x) * t_param;
          const py = s.y + (t.y - s.y) * t_param;
          ctx.beginPath();
          ctx.arc(px, py, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = isOriginLink ? "rgba(234, 179, 8, 0.8)" : "rgba(96, 165, 250, 0.5)";
          ctx.fill();
        }
      });

      // Draw nodes
      nodes.forEach((node) => {
        const color = platformColors[node.platform] || "#6366f1";
        const isOrigin = node.id === "origin";
        const isHovered = hoveredNode === node.id;
        const radius = (node.size / 3) * (isHovered ? 1.3 : 1);

        // Glow
        if (isOrigin || isHovered) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, radius + 8, 0, Math.PI * 2);
          ctx.fillStyle = isOrigin
            ? `rgba(239, 68, 68, ${0.15 + Math.sin(frame * 0.05) * 0.1})`
            : `${color}22`;
          ctx.fill();
        }

        // Node circle
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = color + (isOrigin ? "dd" : "99");
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = isOrigin ? 2 : 1;
        ctx.stroke();

        // Label
        ctx.font = `${isOrigin ? "bold " : ""}${isOrigin ? 11 : 9}px "JetBrains Mono", monospace`;
        ctx.fillStyle = "rgba(226, 232, 240, 0.8)";
        ctx.textAlign = "center";
        ctx.fillText(node.label, node.x, node.y + radius + 14);

        // Origin badge
        if (isOrigin) {
          ctx.font = "bold 8px 'JetBrains Mono', monospace";
          ctx.fillStyle = "#ef4444";
          ctx.fillText("⚑ ORIGIN", node.x, node.y - radius - 8);
        }
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    // Mouse interaction
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      let found: string | null = null;
      nodes.forEach((n) => {
        const dist = Math.sqrt((n.x - mx) ** 2 + (n.y - my) ** 2);
        if (dist < n.size / 2 + 5) found = n.id;
      });
      setHoveredNode(found);
      canvas.style.cursor = found ? "pointer" : "default";
    };
    canvas.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(animRef.current);
      canvas.removeEventListener("mousemove", handleMouseMove);
    };
  }, [hoveredNode]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="glass-panel p-4"
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
          Propagation Network
        </h3>
        <div className="flex gap-3 text-xs">
          {Object.entries(platformColors).map(([k, v]) => (
            <span key={k} className="flex items-center gap-1 text-muted-foreground">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: v }} />
              {k}
            </span>
          ))}
        </div>
      </div>
      <canvas ref={canvasRef} className="w-full rounded-lg" />
    </motion.div>
  );
};

export default NetworkGraph;
