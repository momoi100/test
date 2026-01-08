import { motion } from 'motion/react';
import heartIcon from 'figma:asset/50cf42e0f797d51fab21ab63a4fea505c597fc30.png';
import leafIcon from 'figma:asset/f0b9c7eb503204d843511f463cd7e2c2cac0dd67.png';
import gemIcon from 'figma:asset/1196a9d8b0dab42f650b5c525a6951449b1cb6b4.png';

interface ScoreDisplayProps {
  lives: number;
  correct: number;
  points: number;
}

export function ScoreDisplay({ lives, correct, points }: ScoreDisplayProps) {
  return (
    <div className="flex items-center justify-center gap-6 mb-12 pt-6">
      {/* ライフ（ハート） */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 10 }}
        className="flex items-center gap-3"
      >
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
          <img src={heartIcon} alt="heart" className="w-11 h-11 object-contain" />
        </div>
        <motion.div
          key={lives}
          initial={{ scale: 1.5 }}
          animate={{ scale: 1 }}
          className="text-white font-bold text-2xl drop-shadow-md"
        >
          {lives}
        </motion.div>
      </motion.div>

      {/* 正解数（緑の葉っぱ） */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 10, delay: 0.1 }}
        className="flex items-center gap-3"
      >
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
          <img src={leafIcon} alt="leaf" className="w-11 h-11 object-contain" />
        </div>
        <motion.div
          key={correct}
          initial={{ scale: 1.5 }}
          animate={{ scale: 1 }}
          className="text-white font-bold text-2xl drop-shadow-md"
        >
          {correct}
        </motion.div>
      </motion.div>

      {/* ポイント（星型の宝石） */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 10, delay: 0.2 }}
        className="flex items-center gap-3"
      >
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
          <img src={gemIcon} alt="gem" className="w-11 h-11 object-contain" />
        </div>
        <motion.div
          key={points}
          initial={{ scale: 1.5 }}
          animate={{ scale: 1 }}
          className="text-white font-bold text-2xl drop-shadow-md"
        >
          {points}
        </motion.div>
      </motion.div>
    </div>
  );
}