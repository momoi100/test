import { motion } from 'motion/react';
import { Trophy, RotateCcw } from 'lucide-react';

interface ResultScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

export function ResultScreen({ score, totalQuestions, onRestart }: ResultScreenProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 100, damping: 15 }}
      className="w-full max-w-md mx-auto px-6 text-center"
    >
      {/* トロフィーアイコン */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 150 }}
        className="mb-8"
      >
        <div className="w-24 h-24 mx-auto bg-yellow-400 rounded-full flex items-center justify-center shadow-2xl">
          <Trophy className="w-14 h-14 text-white" />
        </div>
      </motion.div>

      {/* 結果カード */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-white/20 backdrop-blur-sm rounded-3xl p-10 mb-8 shadow-lg"
      >
        <h2 className="text-white text-3xl font-bold mb-6">クイズ完了！</h2>
        <div className="space-y-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.6, type: 'spring', stiffness: 200 }}
            className="text-6xl font-bold text-white mb-4"
          >
            {percentage}%
          </motion.div>
          <div className="text-white text-xl">
            <span className="font-bold text-3xl">{score}</span> / {totalQuestions} 問正解
          </div>
        </div>
      </motion.div>

      {/* リスタートボタン */}
      <motion.button
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onRestart}
        className="bg-white text-blue-500 font-bold text-lg px-10 py-4 rounded-full shadow-xl hover:shadow-2xl transition-shadow flex items-center gap-3 mx-auto"
      >
        <RotateCcw className="w-6 h-6" />
        もう一度挑戦
      </motion.button>
    </motion.div>
  );
}
