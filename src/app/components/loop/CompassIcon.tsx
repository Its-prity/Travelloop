import { motion } from 'motion/react';

interface CompassIconProps {
  className?: string;
  animate?: boolean;
}

export function CompassIcon({ className = "w-7 h-7", animate = false }: CompassIconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      animate={animate ? { rotate: 360 } : {}}
      transition={animate ? { duration: 20, repeat: Infinity, ease: 'linear' } : {}}
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </motion.svg>
  );
}
