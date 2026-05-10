import { motion } from 'motion/react';
import { CompassIcon } from './CompassIcon';

export function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex gap-2"
    >
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0">
        <CompassIcon className="w-4 h-4 text-accent" />
      </div>
      <div className="bg-gradient-to-br from-[#F2F7F4] to-[#F9FAFB] px-5 py-4 rounded-[20px] rounded-bl-[4px] border border-[#E4E4E0]">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2.5 h-2.5 bg-primary rounded-full"
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
