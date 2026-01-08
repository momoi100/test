import { motion } from 'motion/react';

interface QuizQuestionProps {
  question: string;
  options: string[];
  onSelect: (answer: string) => void;
  questionNumber: number;
}

export function QuizQuestion({ question, options, onSelect, questionNumber }: QuizQuestionProps) {
  return (
    <motion.div
      key={questionNumber}
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -300 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className="w-full max-w-lg mx-auto px-6"
    >
      {/* 質問カード */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-[30px] p-10 mb-20 relative"
        style={{
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
        }}
      >
        {/* Q番号バッジ */}
        <div 
          className="absolute -top-4 -left-4 bg-white rounded-full w-16 h-16 flex items-center justify-center"
          style={{
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.15)',
            border: '3px solid #60a5fa',
          }}
        >
          <span className="text-blue-400 font-bold text-lg">Q.{questionNumber}</span>
        </div>
        
        <div className="text-center pt-2">
          <div className="text-gray-800 text-xl font-bold leading-relaxed whitespace-pre-line">
            {question}
          </div>
        </div>
      </motion.div>

      {/* 選択肢 */}
      <div className="space-y-10">
        {options.map((option, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="relative"
          >
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(option)}
              className="w-full bg-white rounded-[26px] px-8 py-6 text-center group transition-all relative"
              style={{
                boxShadow: '0 6px 20px rgba(0, 0, 0, 0.1)',
              }}
            >
              <div className="text-gray-800 font-medium text-base leading-relaxed whitespace-pre-line">
                {option}
              </div>
            </motion.button>
            {/* 吹き出しの三角形 */}
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2">
              <div 
                style={{
                  width: 0,
                  height: 0,
                  borderLeft: '14px solid transparent',
                  borderRight: '14px solid transparent',
                  borderTop: '14px solid white',
                  filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.08))',
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}