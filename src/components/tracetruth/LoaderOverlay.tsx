import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { loadingSteps } from "@/data/mockData";
import { Signal, Search, Brain, BarChart3, Cpu, Map } from "lucide-react";

const icons: Record<string, React.ReactNode> = {
  signal: <Signal className="w-6 h-6" />,
  search: <Search className="w-6 h-6" />,
  brain: <Brain className="w-6 h-6" />,
  chart: <BarChart3 className="w-6 h-6" />,
  cpu: <Cpu className="w-6 h-6" />,
  map: <Map className="w-6 h-6" />,
};

interface LoaderOverlayProps {
  onComplete: () => void;
}

const LoaderOverlay = ({ onComplete }: LoaderOverlayProps) => {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stepDuration = 800;
    const interval = setInterval(() => {
      setStep((s) => {
        if (s >= loadingSteps.length - 1) {
          clearInterval(interval);
          setTimeout(onComplete, 600);
          return s;
        }
        return s + 1;
      });
    }, stepDuration);
    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    const target = ((step + 1) / loadingSteps.length) * 100;
    const anim = setInterval(() => {
      setProgress((p) => {
        if (p >= target) { clearInterval(anim); return target; }
        return p + 2;
      });
    }, 20);
    return () => clearInterval(anim);
  }, [step]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/95 backdrop-blur-xl"
    >
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute inset-0 scanline pointer-events-none" />

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative z-10 flex flex-col items-center gap-8"
      >
        {/* Logo pulse */}
        <div className="relative">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 w-20 h-20 rounded-full bg-neon-blue/20 blur-xl"
          />
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center neon-glow-blue">
            <Map className="w-10 h-10 text-foreground" />
          </div>
        </div>

        <h2 className="text-2xl font-bold neon-text-blue font-mono tracking-wider">
          TRACETRUTH AI
        </h2>

        {/* Steps */}
        <div className="flex flex-col gap-3 w-80">
          {loadingSteps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{
                opacity: i <= step ? 1 : 0.3,
                x: 0,
              }}
              transition={{ delay: i * 0.1 }}
              className={`flex items-center gap-3 text-sm font-mono ${
                i === step ? "neon-text-cyan" : i < step ? "text-neon-green" : "text-muted-foreground"
              }`}
            >
              <span className="w-6 h-6 flex-shrink-0">{icons[s.icon]}</span>
              <span>{s.label}</span>
              {i < step && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="ml-auto text-neon-green"
                >
                  ✓
                </motion.span>
              )}
              {i === step && (
                <motion.span
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="ml-auto"
                >
                  ●
                </motion.span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="w-80 h-1.5 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan rounded-full"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <span className="text-xs text-muted-foreground font-mono">
          {Math.round(progress)}% complete
        </span>
      </motion.div>
    </motion.div>
  );
};

export default LoaderOverlay;
