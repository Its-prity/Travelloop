import { motion } from 'motion/react';
import { CompassIcon } from './CompassIcon';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  quickReplies?: { label: string; action: string }[];
}

interface MessageBubbleProps {
  message: Message;
  showAvatar: boolean;
  onQuickReply?: (label: string) => void;
}

export function MessageBubble({ message, showAvatar, onQuickReply }: MessageBubbleProps) {
  if (message.type === 'user') {
    return (
      <div className="flex justify-end">
        <div className="max-w-[75%]">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="bg-gradient-to-br from-primary to-primary/90 text-white px-4 py-3 text-sm shadow-md"
            style={{ borderRadius: '20px 20px 4px 20px' }}
          >
            {message.content}
          </motion.div>
          <p className="text-[10px] text-[#9CA3AF] mt-1 text-right">
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      {showAvatar ? (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0 shadow-sm"
        >
          <CompassIcon className="w-4 h-4 text-accent" />
        </motion.div>
      ) : (
        <div className="w-7" />
      )}
      <div className="max-w-[75%]">
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="bg-gradient-to-br from-[#F2F7F4] to-[#F9FAFB] text-foreground px-4 py-3 text-sm border border-[#E4E4E0] shadow-sm"
          style={{ borderRadius: '20px 20px 20px 4px' }}
        >
          {message.content}
        </motion.div>
        {message.quickReplies && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex gap-2 mt-3"
          >
            {message.quickReplies.map((reply, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onQuickReply?.(reply.label)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all shadow-sm ${
                  i === 0
                    ? 'bg-gradient-to-r from-primary to-primary/90 text-white hover:shadow-md'
                    : 'bg-white text-primary border-2 border-success/30 hover:bg-success/5 hover:border-success'
                }`}
              >
                {reply.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
