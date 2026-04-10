import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Zap } from "lucide-react";

interface InputBarProps {
  onAnalyze: (query: string) => void;
}

const InputBar = ({ onAnalyze }: InputBarProps) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) onAnalyze(query.trim());
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan rounded-xl opacity-30 group-hover:opacity-50 blur transition-opacity duration-500" />
        <div className="relative flex items-center glass-panel overflow-hidden">
          <Search className="ml-4 w-5 h-5 text-muted-foreground flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter URL, keyword, or hashtag to trace..."
            className="flex-1 bg-transparent px-4 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none text-sm"
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="m-2 px-6 py-2.5 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold text-sm flex items-center gap-2 text-foreground transition-shadow hover:shadow-[0_0_20px_-5px_hsl(217,91%,60%,0.5)]"
          >
            <Zap className="w-4 h-4" />
            Analyze
          </motion.button>
        </div>
      </div>
    </motion.form>
  );
};

export default InputBar;
