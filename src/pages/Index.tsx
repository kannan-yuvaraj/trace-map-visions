import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Map, Shield, Brain, BarChart3, Network, Globe } from "lucide-react";
import ParticleBackground from "@/components/tracetruth/ParticleBackground";
import InputBar from "@/components/tracetruth/InputBar";

const features = [
  { icon: Globe, label: "Cross-Platform Signals", desc: "Sample Reddit, YouTube, Twitter" },
  { icon: Brain, label: "Narrative Breakdown", desc: "True, false or misleading" },
  { icon: BarChart3, label: "Spread Modeling", desc: "How fast a rumour grows" },
  { icon: Network, label: "Network Mapping", desc: "Propagation visualization" },
];

const Index = () => {
  const navigate = useNavigate();

  const handleAnalyze = useCallback(
    (query: string) => {
      navigate("/dashboard", { state: { query } });
    },
    [navigate]
  );

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <ParticleBackground />
      <div className="absolute inset-0 grid-bg opacity-10" />

      <div className="relative z-10 flex flex-col items-center gap-10 px-6 max-w-4xl">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="relative">
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -inset-4 bg-neon-blue/20 rounded-full blur-2xl"
            />
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center neon-glow-blue">
              <Map className="w-8 h-8 text-foreground" />
            </div>
          </div>

          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight">
              <span className="neon-text-blue">TRACE</span>
              <span className="text-foreground">TRUTH AI</span>
            </h1>
            <p className="text-muted-foreground mt-3 text-lg max-w-xl">
              See how a rumour travels: where it starts, how it spreads, and how it comes to look true.
            </p>
          </div>
        </motion.div>

        {/* Input */}
        <InputBar onAnalyze={handleAnalyze} />

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-2xl"
        >
          {features.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="glass-panel-hover p-3 text-center"
            >
              <f.icon className="w-5 h-5 mx-auto mb-2 text-neon-blue" />
              <div className="text-xs font-semibold text-foreground">{f.label}</div>
              <div className="text-[10px] text-muted-foreground">{f.desc}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex items-center gap-2 text-xs text-muted-foreground font-mono"
        >
          <Shield className="w-3 h-3" />
          <span>Design demo with made-up data. It doesn't check real claims.</span>
        </motion.div>
      </div>
    </div>
  );
};

export default Index;
