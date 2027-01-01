import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Map, Network, Clock, Layers } from "lucide-react";
import HeatmapView from "./HeatmapView";
import NetworkGraph from "./NetworkGraph";
import TimelineChart from "./TimelineChart";
import LaunderingPathway from "./LaunderingPathway";

const tabs = [
  { id: "heatmap", label: "Heatmap", icon: Map },
  { id: "network", label: "Network", icon: Network },
  { id: "laundering", label: "Laundering", icon: Layers },
  { id: "timeline", label: "Timeline", icon: Clock },
];

const DashboardTabs = () => {
  const [active, setActive] = useState("heatmap");

  return (
    <div>
      <div className="flex gap-1 mb-4 glass-panel p-1 w-fit max-w-full">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`relative flex items-center gap-2 px-2 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-mono transition-colors ${
              active === tab.id ? "text-foreground" : "text-muted-foreground hover:text-foreground/70"
            }`}
          >
            {active === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-neon-blue/10 border border-neon-blue/30 rounded-lg"
                transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
              />
            )}
            <tab.icon className="hidden sm:block w-4 h-4 relative z-10" />
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {active === "heatmap" && <HeatmapView />}
          {active === "network" && <NetworkGraph />}
          {active === "laundering" && <LaunderingPathway />}
          {active === "timeline" && <TimelineChart />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default DashboardTabs;
