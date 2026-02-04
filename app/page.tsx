'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PlusIcon, 
  MinusIcon, 
  RefreshCwIcon,
  HeartIcon
} from 'lucide-react';

interface CounterProps {
  initialCount?: number;
}

const Counter: React.FC<CounterProps> = ({ initialCount = 0 }) => {
  const [count, setCount] = useState(initialCount);
  const [isAnimating, setIsAnimating] = useState(false);
  const [lastAction, setLastAction] = useState<'increment' | 'decrement' | null>(null);

  // Animate count changes
  useEffect(() => {
    if (count !== initialCount) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 200);
      return () => clearTimeout(timer);
    }
  }, [count, initialCount]);

  const increment = () => {
    setCount((prev) => prev + 1);
    setLastAction('increment');
  };

  const decrement = () => {
    setCount((prev) => Math.max(0, prev - 1));
    setLastAction('decrement');
  };

  const reset = () => {
    setCount(0);
    setLastAction(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 bg-gradient-to-br from-slate-900 via-slate-950 to-black">
      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -right-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-fuchsia-600/10 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Main counter container */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-col items-center gap-8"
      >
        <div className="text-center">
          <h1 className="text-5xl sm:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Counter
          </h1>
          <p className="mt-2 text-slate-400">
            {count === 0 ? "Ready to start counting" : "Keep the momentum going"}
          </p>
        </div>

        {/* Count display */}
        <motion.div
          key={count}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", duration: 0.3 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full blur-xl opacity-40" />
          <div className="relative w-40 h-40 flex items-center justify-center bg-slate-800/80 backdrop-blur-md rounded-full border border-slate-700 shadow-2xl">
            <span className={`text-7xl font-bold ${isAnimating ? 'text-purple-400' : 'text-white'} transition-colors duration-200`}>
              {count}
            </span>
          </div>
        </motion.div>

        {/* Controls */}
        <div className="flex gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={decrement}
            disabled={count === 0}
            className={`p-4 rounded-full shadow-lg transition-all ${
              count === 0 
                ? 'bg-slate-800/50 text-slate-600 cursor-not-allowed' 
                : 'bg-slate-800 text-white hover:bg-slate-700 hover:text-red-400'
            }`}
          >
            <MinusIcon className="w-8 h-8" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={increment}
            className="p-4 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:from-purple-500 hover:to-indigo-500 transition-all"
          >
            <PlusIcon className="w-8 h-8" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={reset}
            className="p-4 rounded-full bg-slate-800 text-white hover:bg-slate-700 hover:text-yellow-400 shadow-lg transition-all"
          >
            <RefreshCwIcon className="w-8 h-8" />
          </motion.button>
        </div>

        {/* Last action indicator */}
        {lastAction && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-sm font-medium text-slate-400"
          >
            {lastAction === 'increment' ? 'Added one!' : 'Subtracted one'}
          </motion.div>
        )}

        {/* Like button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="flex items-center gap-2 text-slate-500 hover:text-rose-500 transition-colors"
        >
          <HeartIcon className="w-6 h-6" />
          <span>Like this counter</span>
        </motion.button>
      </motion.div>
    </div>
  );
};

export default function Home() {
  return <Counter />;
}