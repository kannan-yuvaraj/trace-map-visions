import { motion } from "framer-motion";
import { mockMetrics } from "@/data/mockData";
import { MessageSquare, Eye, Users, Globe, TrendingUp, Hash } from "lucide-react";

const metrics = [
  { label: "Reddit Posts", value: mockMetrics.redditPosts.toLocaleString(), icon: MessageSquare, color: "text-neon-blue" },
  { label: "Reddit Comments", value: mockMetrics.redditComments.toLocaleString(), icon: Hash, color: "text-neon-blue" },
  { label: "YouTube Videos", value: mockMetrics.youtubeVideos.toLocaleString(), icon: Eye, color: "text-destructive" },
  { label: "YouTube Views", value: (mockMetrics.youtubeViews / 1_000_000).toFixed(1) + "M", icon: Users, color: "text-destructive" },
  { label: "Countries", value: mockMetrics.countriesReached.toString(), icon: Globe, color: "neon-text-cyan" },
  { label: "Engagement", value: mockMetrics.engagementScore + "/10", icon: TrendingUp, color: "neon-text-purple" },
];

const MetricsPanel = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="grid grid-cols-3 md:grid-cols-6 gap-3"
    >
      {metrics.map((m, i) => (
        <motion.div
          key={m.label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 * i }}
          whileHover={{ scale: 1.05 }}
          className="glass-panel-hover p-3 text-center"
        >
          <m.icon className={`w-4 h-4 mx-auto mb-1.5 ${m.color}`} />
          <div className={`text-lg font-bold font-mono ${m.color}`}>{m.value}</div>
          <div className="text-[10px] text-muted-foreground mt-0.5">{m.label}</div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default MetricsPanel;
