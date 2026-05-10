import { motion } from 'motion/react';
import { Send, Mic } from 'lucide-react';
import { Input } from '../ui/input';

interface InputBarProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
}

export function InputBar({ value, onChange, onSend, onKeyPress }: InputBarProps) {
  return (
    <div className="h-16 px-4 flex items-center gap-2 border-t border-[#E4E4E0] bg-white">
      <div className="flex-1 relative">
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={onKeyPress}
          placeholder="Ask Loop anything..."
          className="h-11 bg-[#F9FAFB] border-2 border-[#E4E4E0] focus:border-accent text-sm rounded-xl pr-10 transition-all"
        />
        {value && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-accent font-medium"
          >
            ⏎
          </motion.div>
        )}
      </div>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-10 h-10 flex items-center justify-center text-[#6B6B6B] hover:text-primary hover:bg-muted rounded-xl transition-colors"
      >
        <Mic className="w-5 h-5" />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onSend}
        disabled={!value.trim()}
        className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all ${
          value.trim()
            ? 'bg-gradient-to-br from-accent to-accent/90 text-white shadow-lg hover:shadow-xl'
            : 'bg-[#E4E4E0] text-[#9CA3AF]'
        }`}
      >
        <Send className="w-5 h-5" />
      </motion.button>
    </div>
  );
}
