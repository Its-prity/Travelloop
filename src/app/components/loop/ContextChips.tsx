import { motion } from 'motion/react';

interface ContextChipsProps {
  chips: string[];
  selectedChip: number | null;
  onChipClick: (chip: string, index: number) => void;
}

export function ContextChips({ chips, selectedChip, onChipClick }: ContextChipsProps) {
  return (
    <div className="h-14 px-4 flex items-center gap-2 overflow-x-auto scrollbar-hide border-b border-[#E4E4E0] bg-gradient-to-b from-[#FAFAF7]/50 to-transparent">
      {chips.map((chip, index) => (
        <motion.button
          key={index}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onChipClick(chip, index)}
          className={`flex-shrink-0 h-8 px-4 rounded-full text-xs font-medium transition-all ${
            selectedChip === index
              ? 'bg-primary text-white shadow-lg'
              : 'bg-white border-2 border-[#E4E4E0] text-primary hover:border-accent hover:bg-accent/5'
          }`}
        >
          {chip}
        </motion.button>
      ))}
    </div>
  );
}
