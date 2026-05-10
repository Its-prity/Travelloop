import { motion } from 'motion/react';
import { MapPin, DollarSign, Calendar, Sparkles } from 'lucide-react';
import { CompassIcon } from './CompassIcon';

interface EmptyStateProps {
  onSuggestionClick: (text: string) => void;
}

const suggestionCards = [
  { emoji: '🌍', icon: MapPin, text: 'Where should I travel next?', gradient: 'from-blue-500/10 to-cyan-500/10' },
  { emoji: '💰', icon: DollarSign, text: 'Help me plan on a budget', gradient: 'from-amber-500/10 to-yellow-500/10' },
  { emoji: '🗓', icon: Calendar, text: 'Build a 7-day itinerary', gradient: 'from-green-500/10 to-emerald-500/10' },
  { emoji: '✅', icon: Sparkles, text: 'Check my packing list', gradient: 'from-purple-500/10 to-pink-500/10' },
];

export function EmptyState({ onSuggestionClick }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center h-full text-center px-4 py-6"
    >
      <motion.div
        className="w-20 h-20 mb-5 relative"
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl" />
        <CompassIcon className="w-full h-full text-accent relative z-10" />
      </motion.div>

      <h3 className="text-xl font-bold text-primary mb-2 flex items-center gap-2 justify-center">
        Hi, I'm Loop!{' '}
        <motion.span
          animate={{ rotate: [0, 20, 0] }}
          transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
        >
          👋
        </motion.span>
      </h3>

      <p className="text-sm text-[#6B6B6B] mb-6 max-w-[280px] leading-relaxed">
        I can help you plan smarter trips, stay on budget, and discover hidden gems.
      </p>

      <div className="grid grid-cols-2 gap-3 w-full max-w-[340px]">
        {suggestionCards.map((card, index) => (
          <motion.button
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSuggestionClick(card.text)}
            className={`h-[90px] rounded-2xl bg-gradient-to-br ${card.gradient} border-2 border-[#E4E4E0] p-4 flex flex-col items-start justify-between hover:border-accent hover:shadow-lg transition-all text-left group`}
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl">{card.emoji}</span>
              <card.icon className="w-4 h-4 text-primary/40 group-hover:text-accent transition-colors" />
            </div>
            <span className="text-[13px] font-medium text-foreground leading-tight">
              {card.text}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
