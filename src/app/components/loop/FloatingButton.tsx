import { motion, AnimatePresence } from 'motion/react';
import { CompassIcon } from './CompassIcon';

interface FloatingButtonProps {
  isOpen: boolean;
  isHovered: boolean;
  hasMessages: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onClick: () => void;
}

export function FloatingButton({
  isOpen,
  isHovered,
  hasMessages,
  onHoverStart,
  onHoverEnd,
  onClick,
}: FloatingButtonProps) {
  const pulseVariants = {
    initial: { scale: 1 },
    pulse: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatDelay: 3,
      },
    },
  };

  return (
    <motion.button
      variants={pulseVariants}
      initial="initial"
      animate={!isOpen ? 'pulse' : 'initial'}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onHoverStart={onHoverStart}
      onHoverEnd={onHoverEnd}
      onClick={onClick}
      className="fixed bottom-6 right-6 z-50 bg-gradient-to-br from-primary to-primary/90 rounded-full flex items-center justify-center transition-all overflow-hidden"
      style={{
        width: isHovered ? '180px' : '64px',
        height: '64px',
        boxShadow: '0 8px 32px rgba(26, 58, 42, 0.4)',
      }}
    >
      {/* Animated halo ring */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-accent"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ padding: '4px' }}
      />

      <div className="flex items-center justify-center gap-2 relative z-10">
        <CompassIcon className="w-7 h-7 text-accent flex-shrink-0" animate={isHovered} />
        <AnimatePresence>
          {isHovered && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="text-white text-sm font-semibold whitespace-nowrap overflow-hidden"
            >
              Ask Loop
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Notification dot */}
      {!isOpen && !hasMessages && (
        <motion.div
          className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full flex items-center justify-center"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-2 h-2 bg-white rounded-full" />
        </motion.div>
      )}
    </motion.button>
  );
}
