import { motion } from 'motion/react';
import { X, Minus, Maximize2, Sparkles } from 'lucide-react';
import { CompassIcon } from './CompassIcon';

interface ChatHeaderProps {
  onMinimize: () => void;
  onExpand: () => void;
  onClose: () => void;
}

export function ChatHeader({ onMinimize, onExpand, onClose }: ChatHeaderProps) {
  return (
    <div className="h-16 px-5 flex items-center justify-between border-b border-[#E4E4E0] bg-gradient-to-r from-[#FAFAF7] to-white">
      <div className="flex items-center gap-3">
        <motion.div
          className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-md"
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
        >
          <CompassIcon className="w-6 h-6 text-accent" />
        </motion.div>
        <div>
          <p className="text-base font-bold text-primary leading-tight flex items-center gap-1">
            Loop <Sparkles className="w-3 h-3 text-accent" />
          </p>
          <p className="text-xs text-[#6B6B6B] flex items-center gap-1 mt-0.5">
            <span className="w-1.5 h-1.5 bg-success rounded-full animate-pulse" />
            Online now
          </p>
        </div>
      </div>
      <div className="flex items-center gap-1">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onMinimize}
          className="w-8 h-8 flex items-center justify-center text-[#6B6B6B] hover:text-foreground hover:bg-muted rounded-lg transition-colors"
        >
          <Minus className="w-5 h-5" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onExpand}
          className="w-8 h-8 flex items-center justify-center text-[#6B6B6B] hover:text-foreground hover:bg-muted rounded-lg transition-colors"
        >
          <Maximize2 className="w-5 h-5" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center text-[#6B6B6B] hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
}
