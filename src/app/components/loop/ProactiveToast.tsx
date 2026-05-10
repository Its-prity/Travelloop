import { motion } from 'motion/react';
import { X, Sparkles } from 'lucide-react';

interface ProactiveToastProps {
  onClose: () => void;
  onClick: () => void;
}

export function ProactiveToast({ onClose, onClick }: ProactiveToastProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.9 }}
      whileHover={{ scale: 1.02 }}
      className="fixed bottom-24 right-6 z-50 w-[300px] bg-gradient-to-br from-white to-[#FAFAF7] rounded-2xl border-2 border-accent/20 p-4 cursor-pointer shadow-2xl"
      onClick={onClick}
    >
      <motion.div
        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
      />

      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute top-3 right-3 text-[#9CA3AF] hover:text-foreground z-10"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="flex gap-3 relative z-10">
        <motion.div
          className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0 shadow-lg"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Sparkles className="w-5 h-5 text-accent" />
        </motion.div>
        <div className="flex-1">
          <p className="text-sm font-bold text-primary mb-1">
            Loop has a suggestion! ✨
          </p>
          <p className="text-xs text-[#6B6B6B] leading-relaxed">
            I can help optimize your itinerary and save up to 30% on costs.
          </p>
        </div>
      </div>

      <div className="mt-3 h-1.5 bg-[#F2F7F4] rounded-full overflow-hidden relative">
        <motion.div
          className="h-full bg-gradient-to-r from-accent via-accent/80 to-accent rounded-full"
          initial={{ width: '100%' }}
          animate={{ width: '0%' }}
          transition={{ duration: 8, ease: 'linear' }}
        />
      </div>
    </motion.div>
  );
}
