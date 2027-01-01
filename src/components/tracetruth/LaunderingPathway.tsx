import { motion } from "framer-motion";
import { useState } from "react";
import { Shield, ArrowDown, ExternalLink, Clock, Users, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";

interface LaunderingStep {
  id: string;
  tier: number;
  tierLabel: string;
  source: string;
  platform: string;
  credibilityBefore: number;
  credibilityAfter: number;
  timestamp: string;
  audience: string;
  action: string;
  quote: string;
  tactic: string;
  color: string;
  glow: string;
}

const steps: LaunderingStep[] = [
  {
    id: "s0",
    tier: 0,
    tierLabel: "ORIGIN",
    source: "ConspiracyBlog.net",
    platform: "Blog",
    credibilityBefore: 0,
    credibilityAfter: 5,
    timestamp: "Mar 1, 08:14 AM",
    audience: "12K readers",
    action: "Published fabricated article",
    quote: "\"Leaked documents prove 5G towers emit DNA-fragmenting radiation at frequencies banned in 14 countries.\"",
    tactic: "Fabricated authority — cites non-existent documents",
    color: "hsl(0, 72%, 55%)",
    glow: "rgba(239,68,68,0.3)",
  },
  {
    id: "s1",
    tier: 1,
    tierLabel: "SOCIAL AMPLIFICATION",
    source: "r/conspiracy + @InfoWarrior",
    platform: "Reddit / Twitter",
    credibilityBefore: 5,
    credibilityAfter: 18,
    timestamp: "Mar 2, 11:03 AM",
    audience: "2.2M combined reach",
    action: "Cross-posted with emotional framing",
    quote: "\"They don't want you to see this. A whistleblower just confirmed what we've been saying about 5G. Thread 🧵👇\"",
    tactic: "Emotional appeal — urgency + suppression narrative",
    color: "hsl(25, 95%, 53%)",
    glow: "rgba(249,115,22,0.3)",
  },
  {
    id: "s2",
    tier: 2,
    tierLabel: "PSEUDO-AUTHORITY",
    source: "Dr. FakeName (YouTube)",
    platform: "YouTube",
    credibilityBefore: 18,
    credibilityAfter: 42,
    timestamp: "Mar 6, 20:12 PM",
    audience: "890K subscribers",
    action: "Published 22-min analysis video",
    quote: "\"As a former research scientist, I can confirm these frequencies do interact with cellular DNA. The peer-reviewed evidence is clear.\"",
    tactic: "Credential laundering — revoked academic cites fabricated studies",
    color: "hsl(45, 93%, 47%)",
    glow: "rgba(234,179,8,0.3)",
  },
  {
    id: "s3",
    tier: 3,
    tierLabel: "LOCAL NEWS PICKUP",
    source: "LocalNews.com",
    platform: "News",
    credibilityBefore: 42,
    credibilityAfter: 61,
    timestamp: "Mar 7, 06:15 AM",
    audience: "45K daily readers",
    action: "Published article citing YouTube video",
    quote: "\"Concerns grow over 5G safety as scientists raise alarm — a viral video by a former researcher has reignited the debate.\"",
    tactic: "Source obfuscation — \"scientists\" = one discredited individual",
    color: "hsl(270, 60%, 55%)",
    glow: "rgba(168,85,247,0.3)",
  },
  {
    id: "s4",
    tier: 4,
    tierLabel: "MAINSTREAM BROADCAST",
    source: "CableNews Tonight",
    platform: "Cable News",
    credibilityBefore: 61,
    credibilityAfter: 78,
    timestamp: "Mar 10, 19:00 PM",
    audience: "3.2M viewers",
    action: "Featured in evening broadcast panel",
    quote: "\"Local news outlets are reporting that scientists are questioning the safety of 5G infrastructure...\"",
    tactic: "Attribution chain — cites local news citing YouTube citing blog",
    color: "hsl(217, 91%, 60%)",
    glow: "rgba(59,130,246,0.3)",
  },
  {
    id: "s5",
    tier: 5,
    tierLabel: "POLITICAL LEGITIMIZATION",
    source: "@SenatorX",
    platform: "Twitter / Senate Floor",
    credibilityBefore: 78,
    credibilityAfter: 92,
    timestamp: "Mar 12, 10:30 AM",
    audience: "2.1M followers + C-SPAN",
    action: "Referenced in official statement",
    quote: "\"Multiple news outlets have confirmed growing scientific concerns about 5G. I'm calling for an immediate investigation.\"",
    tactic: "Institutional capture — political authority grants final legitimacy",
    color: "hsl(190, 90%, 55%)",
    glow: "rgba(6,182,212,0.3)",
  },
];

const LaunderingPathway = () => {
  const [expandedStep, setExpandedStep] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="glass-panel p-5 space-y-6"
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1">
            Institutional Laundering Pathway
          </h3>
          <p className="text-sm text-muted-foreground max-w-xl">
            How this claim climbed the credibility ladder from a fringe blog to political legitimacy in <span className="neon-text-cyan font-mono">11 days</span>.
          </p>
        </div>
        <div className="glass-panel px-3 py-2 text-center">
          <div className="text-[10px] font-mono text-muted-foreground uppercase">Credibility Gain</div>
          <div className="text-2xl font-black text-destructive">+87%</div>
        </div>
      </div>

      {/* Credibility bar (horizontal summary) */}
      <div className="glass-panel p-3">
        <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground mb-2">
          <span>CREDIBILITY TRAJECTORY</span>
          <span>5% → 92%</span>
        </div>
        <div className="relative h-3 bg-muted rounded-full overflow-hidden">
          {steps.map((step, i) => {
            const left = (step.credibilityBefore / 100) * 100;
            const width = ((step.credibilityAfter - step.credibilityBefore) / 100) * 100;
            return (
              <motion.div
                key={step.id}
                initial={{ width: 0 }}
                animate={{ width: `${width}%` }}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
                className="absolute top-0 h-full rounded-full"
                style={{
                  left: `${left}%`,
                  background: step.color,
                  opacity: 0.8,
                }}
              />
            );
          })}
        </div>
        <div className="flex justify-between mt-1.5">
          {steps.map((step) => (
            <div key={step.id} className="text-[8px] font-mono text-muted-foreground text-center" style={{ width: `${100 / steps.length}%` }}>
              {step.tierLabel.split(" ")[0]}
            </div>
          ))}
        </div>
      </div>

      {/* Steps */}
      <div className="relative">
        {/* Vertical spine */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-destructive via-accent to-neon-cyan opacity-30" />

        <div className="space-y-1">
          {steps.map((step, i) => {
            const isExpanded = expandedStep === step.id;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.4 }}
              >
                {/* Connector arrow */}
                {i > 0 && (
                  <div className="flex items-center gap-3 pl-4 py-1">
                    <ArrowDown className="w-4 h-4 text-muted-foreground/40" />
                    <div className="text-[10px] font-mono text-muted-foreground/50 flex items-center gap-1.5">
                      <TrendingUp className="w-3 h-3" />
                      Credibility: {steps[i - 1].credibilityAfter}% → {step.credibilityAfter}%
                    </div>
                  </div>
                )}

                <motion.button
                  onClick={() => setExpandedStep(isExpanded ? null : step.id)}
                  whileHover={{ scale: 1.005 }}
                  className="w-full text-left"
                >
                  <div
                    className="relative flex gap-4 p-4 rounded-xl border transition-all duration-300"
                    style={{
                      borderColor: isExpanded ? step.color : "hsl(222, 30%, 18%)",
                      background: isExpanded
                        ? `linear-gradient(135deg, ${step.glow}, transparent 60%)`
                        : "hsl(222, 40%, 8% / 0.6)",
                      boxShadow: isExpanded ? `0 0 30px -10px ${step.glow}` : "none",
                    }}
                  >
                    {/* Tier badge */}
                    <div className="flex-shrink-0 flex flex-col items-center gap-1">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-black"
                        style={{ backgroundColor: step.color + "22", color: step.color, border: `1.5px solid ${step.color}55` }}
                      >
                        {step.tier}
                      </div>
                      <span className="text-[8px] font-mono text-muted-foreground">{step.platform}</span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full uppercase tracking-wider"
                          style={{ backgroundColor: step.color + "20", color: step.color }}
                        >
                          {step.tierLabel}
                        </span>
                        <span className="text-[10px] font-mono text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {step.timestamp}
                        </span>
                      </div>

                      <div className="text-sm font-semibold text-foreground mb-0.5">{step.source}</div>
                      <div className="text-xs text-muted-foreground">{step.action}</div>

                      {/* Expanded details */}
                      <motion.div
                        initial={false}
                        animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 space-y-3">
                          {/* Quote */}
                          <div
                            className="text-xs italic leading-relaxed p-3 rounded-lg border-l-2"
                            style={{ borderColor: step.color, backgroundColor: "hsl(222, 40%, 6% / 0.8)" }}
                          >
                            {step.quote}
                          </div>

                          {/* Tactic */}
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: step.color }} />
                            <div>
                              <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-0.5">Tactic Detected</div>
                              <div className="text-xs text-foreground">{step.tactic}</div>
                            </div>
                          </div>

                          {/* Stats row */}
                          <div className="flex gap-4 text-[10px] font-mono">
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Users className="w-3 h-3" /> {step.audience}
                            </div>
                            <div className="flex items-center gap-1" style={{ color: step.color }}>
                              <Shield className="w-3 h-3" /> Credibility: {step.credibilityBefore}% → {step.credibilityAfter}%
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Credibility badge */}
                    <div className="flex-shrink-0 text-right">
                      <div
                        className="text-xl font-black font-mono"
                        style={{ color: step.color }}
                      >
                        {step.credibilityAfter}%
                      </div>
                      <div className="text-[9px] text-muted-foreground">perceived<br />credibility</div>
                    </div>
                  </div>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="glass-panel p-4 border border-destructive/20"
        style={{ background: "linear-gradient(135deg, rgba(239,68,68,0.05), transparent 60%)" }}
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center justify-center flex-shrink-0">
            <CheckCircle className="w-5 h-5 text-destructive" />
          </div>
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-destructive mb-1">Laundering Complete</div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              In <span className="text-foreground font-semibold">11 days</span>, this claim traveled from a fringe conspiracy blog
              to a <span className="text-foreground font-semibold">U.S. Senator's official statement</span>,
              gaining <span className="neon-text-cyan font-mono font-bold">+87% perceived credibility</span> through
              a chain of 6 intermediaries. Each step stripped away the original source while adding new authority.
              By the time it reached mainstream audiences, the fabricated blog post had been transformed into
              "growing scientific consensus."
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LaunderingPathway;
