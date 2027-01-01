import { motion } from "framer-motion";
import { mockAIInsight } from "@/data/mockData";
import { ShieldAlert, Target, Calendar, Brain } from "lucide-react";

const riskColors: Record<string, string> = {
  LOW: "text-neon-green",
  MEDIUM: "text-yellow-400",
  HIGH: "neon-text-purple",
  CRITICAL: "text-destructive",
};

const riskGlow: Record<string, string> = {
  LOW: "neon-glow-blue",
  MEDIUM: "",
  HIGH: "neon-glow-purple",
  CRITICAL: "neon-glow-red",
};

const InsightCard = () => {
  const data = mockAIInsight;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-panel p-6 space-y-5"
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1">
            Example report
          </h3>
          <p className="text-sm text-muted-foreground font-mono">
            Semantic Anchor: <span className="neon-text-cyan">"{data.semanticAnchor}"</span>
          </p>
        </div>
        <Brain className="w-5 h-5 text-neon-purple" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Credibility */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className={`glass-panel p-4 text-center ${riskGlow[data.riskLevel]}`}
        >
          <ShieldAlert className="w-5 h-5 mx-auto mb-2 text-destructive" />
          <div className="text-3xl font-black text-destructive">{data.credibilityScore}%</div>
          <div className="text-xs text-muted-foreground mt-1">Credibility</div>
        </motion.div>

        {/* Risk */}
        <motion.div whileHover={{ scale: 1.03 }} className="glass-panel p-4 text-center">
          <Target className="w-5 h-5 mx-auto mb-2 text-neon-purple" />
          <div className={`text-xl sm:text-2xl font-black ${riskColors[data.riskLevel]}`}>{data.riskLevel}</div>
          <div className="text-xs text-muted-foreground mt-1">Risk Level</div>
        </motion.div>

        {/* Spread */}
        <motion.div whileHover={{ scale: 1.03 }} className="glass-panel p-4 text-center">
          <div className="w-5 h-5 mx-auto mb-2 neon-text-cyan text-lg">⚡</div>
          <div className="text-3xl font-black neon-text-cyan">{(data.spreadProbability * 100).toFixed(0)}%</div>
          <div className="text-xs text-muted-foreground mt-1">Spread Probability</div>
        </motion.div>

        {/* Origin */}
        <motion.div whileHover={{ scale: 1.03 }} className="glass-panel p-4 text-center">
          <Calendar className="w-5 h-5 mx-auto mb-2 text-neon-blue" />
          <div className="text-[11px] sm:text-sm font-bold neon-text-blue break-words">{data.originPlatform}</div>
          <div className="text-xs text-muted-foreground mt-1">{data.originDate}</div>
        </motion.div>
      </div>

      {/* Explanation */}
      <div className="glass-panel p-4">
        <p className="text-sm text-muted-foreground leading-relaxed">{data.explanation}</p>
      </div>

      {/* Half-truths */}
      <div>
        <h4 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3">
          Half-Truth Analysis
        </h4>
        <div className="space-y-2">
          {data.halfTruths.map((ht, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i }}
              className="flex items-center gap-3 text-sm"
            >
              <span
                className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${
                  ht.verdict === "TRUE"
                    ? "bg-neon-green/20 text-neon-green"
                    : ht.verdict === "FALSE"
                    ? "bg-destructive/20 text-destructive"
                    : "bg-yellow-500/20 text-yellow-400"
                }`}
              >
                {ht.verdict}
              </span>
              <span className="text-muted-foreground">{ht.claim}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default InsightCard;
