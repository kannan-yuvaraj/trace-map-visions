import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { mockTimeline } from "@/data/mockData";

const TimelineChart = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="glass-panel p-4"
    >
      <h3 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
        Viral Spread Timeline
      </h3>

      <ResponsiveContainer width="100%" height={400}>
        <AreaChart data={mockTimeline}>
          <defs>
            <linearGradient id="gradReddit" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.4} />
              <stop offset="100%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradYoutube" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(0, 72%, 55%)" stopOpacity={0.4} />
              <stop offset="100%" stopColor="hsl(0, 72%, 55%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" />
          <XAxis
            dataKey="date"
            tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 11, fontFamily: "JetBrains Mono" }}
            axisLine={{ stroke: "hsl(222, 30%, 18%)" }}
          />
          <YAxis
            tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 11, fontFamily: "JetBrains Mono" }}
            axisLine={{ stroke: "hsl(222, 30%, 18%)" }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(222, 40%, 8%)",
              border: "1px solid hsl(222, 30%, 20%)",
              borderRadius: "8px",
              fontFamily: "JetBrains Mono",
              fontSize: 12,
              color: "hsl(210, 40%, 96%)",
            }}
          />
          <Legend
            wrapperStyle={{ fontFamily: "JetBrains Mono", fontSize: 11 }}
          />
          <Area
            type="monotone"
            dataKey="reddit"
            stroke="hsl(217, 91%, 60%)"
            fill="url(#gradReddit)"
            strokeWidth={2}
            name="Reddit"
            animationDuration={1500}
          />
          <Area
            type="monotone"
            dataKey="youtube"
            stroke="hsl(0, 72%, 55%)"
            fill="url(#gradYoutube)"
            strokeWidth={2}
            name="YouTube"
            animationDuration={1500}
            animationBegin={300}
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default TimelineChart;
