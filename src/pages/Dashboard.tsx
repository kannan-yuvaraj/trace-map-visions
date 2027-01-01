import { useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Map } from "lucide-react";
import LoaderOverlay from "@/components/tracetruth/LoaderOverlay";
import InsightCard from "@/components/tracetruth/InsightCard";
import DashboardTabs from "@/components/tracetruth/DashboardTabs";
import MetricsPanel from "@/components/tracetruth/MetricsPanel";
import { exampleClaim } from "@/data/mockData";

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const query = (location.state as { query?: string })?.query;
  const [loading, setLoading] = useState(true);

  const handleComplete = useCallback(() => setLoading(false), []);

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 grid-bg opacity-5" />

      <AnimatePresence>
        {loading && <LoaderOverlay onComplete={handleComplete} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-7xl mx-auto px-4 py-6 space-y-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/")}
                className="glass-panel p-2 hover:border-neon-blue/30 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-muted-foreground" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                  <Map className="w-4 h-4 text-foreground" />
                </div>
                <div>
                  <h1 className="text-lg font-bold font-mono">
                    <span className="neon-text-blue">TRACE</span>
                    <span className="text-foreground">TRUTH AI</span>
                  </h1>
                  <p className="text-xs text-muted-foreground font-mono truncate max-w-xs">
                    Example: "{exampleClaim}"
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p role="note" className="glass-panel border-yellow-400/40 px-4 py-3 text-sm text-foreground">
            <strong className="text-yellow-400">This is a made-up example.</strong>{" "}
            {query && <>TraceTruth AI didn't check "{query}". </>}
            Every account, number and quote below is invented to show how a rumour can spread.
          </p>

          {/* AI Insight */}
          <InsightCard />

          {/* Metrics */}
          <MetricsPanel />

          {/* Tabs */}
          <DashboardTabs />
        </motion.div>
      )}
    </div>
  );
};

export default Dashboard;
