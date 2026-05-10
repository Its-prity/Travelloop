import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { ChevronDown, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { motion, AnimatePresence } from 'motion/react';

// Loop bot components
import { FloatingButton } from './loop/FloatingButton';
import { ProactiveToast } from './loop/ProactiveToast';
import { ChatHeader } from './loop/ChatHeader';
import { ContextChips } from './loop/ContextChips';
import { EmptyState } from './loop/EmptyState';
import { MessageBubble } from './loop/MessageBubble';
import { TypingIndicator } from './loop/TypingIndicator';
import { InputBar } from './loop/InputBar';
import { CompassIcon } from './loop/CompassIcon';
import { getContextChips, getAIResponse, getQuickReplies } from './loop/utils';
import type { Message } from './loop/types';

export default function LoopBot() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedChip, setSelectedChip] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const contextChips = getContextChips(location.pathname);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Handle message sending
  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: text,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: getAIResponse(text),
        timestamp: new Date(),
        quickReplies: getQuickReplies(text),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  // Handle chip click
  const handleChipClick = (chip: string, index: number) => {
    setSelectedChip(index);
    handleSendMessage(chip.replace(/^[^\s]+\s/, ''));
    setTimeout(() => setSelectedChip(null), 300);
  };

  // Show proactive toast
  useEffect(() => {
    if (location.pathname.includes('/build-itinerary') && !isOpen && messages.length === 0) {
      const timer = setTimeout(() => {
        setShowToast(true);
        setTimeout(() => setShowToast(false), 8000);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, isOpen, messages.length]);

  return (
    <>
      {/* Proactive Toast */}
      <AnimatePresence>
        {showToast && !isOpen && (
          <ProactiveToast
            onClose={() => setShowToast(false)}
            onClick={() => {
              setShowToast(false);
              setIsOpen(true);
            }}
          />
        )}
      </AnimatePresence>

      {/* Floating Trigger Button */}
      <FloatingButton
        isOpen={isOpen}
        isHovered={isHovered}
        hasMessages={messages.length > 0}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onClick={() => setIsOpen(!isOpen)}
      />

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && !isExpanded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-24 right-6 z-50 w-[400px] h-[560px] bg-white rounded-[24px] flex flex-col overflow-hidden border border-[#E4E4E0]"
            style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}
          >
            {/* Header */}
            <ChatHeader
              onMinimize={() => setIsOpen(false)}
              onExpand={() => setIsExpanded(true)}
              onClose={() => setIsOpen(false)}
            />

            {/* Context Chips */}
            <ContextChips
              chips={contextChips}
              selectedChip={selectedChip}
              onChipClick={handleChipClick}
            />

            {/* Messages Area */}
            <ScrollArea className="flex-1 p-5">
              {messages.length === 0 ? (
                <EmptyState onSuggestionClick={handleSendMessage} />
              ) : (
                <div className="space-y-4">
                  {messages.map((message, index) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <MessageBubble
                        message={message}
                        showAvatar={index === 0 || messages[index - 1].type === 'user'}
                        onQuickReply={handleSendMessage}
                      />
                    </motion.div>
                  ))}
                  {isTyping && <TypingIndicator />}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </ScrollArea>

            {/* Input Bar */}
            <InputBar
              value={inputValue}
              onChange={setInputValue}
              onSend={() => handleSendMessage(inputValue)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Screen Overlay */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(12px)' }}
            onClick={() => setIsExpanded(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[800px] h-[650px] bg-white rounded-[24px] flex overflow-hidden shadow-2xl"
            >
              {/* Left Sidebar */}
              <div className="w-[260px] bg-gradient-to-br from-[#FAFAF7] to-[#F2F7F4] p-6 border-r border-[#E4E4E0]">
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mb-3 shadow-lg">
                    <CompassIcon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="font-bold text-primary text-lg mb-1">Loop AI</h3>
                  <p className="text-xs text-[#6B6B6B]">Your travel companion</p>
                </div>

                <h4 className="text-xs font-bold text-[#6B6B6B] uppercase tracking-wider mb-4">
                  What I can do
                </h4>
                <div className="space-y-3 mb-6">
                  {[
                    { icon: '🗺', text: 'Plan multi-city trips' },
                    { icon: '💰', text: 'Track & optimize budget' },
                    { icon: '📋', text: 'Smart packing lists' },
                    { icon: '🏙', text: 'Discover hidden gems' },
                    { icon: '📅', text: 'Optimize travel dates' },
                    { icon: '✈️', text: 'Find best flight deals' },
                    { icon: '📊', text: 'Expense analytics' },
                    { icon: '🌦', text: 'Weather forecasts' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-3 text-sm text-foreground"
                    >
                      <span className="text-lg">{item.icon}</span>
                      <span>{item.text}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="pt-4 border-t border-[#E4E4E0]">
                  <p className="text-[10px] text-[#9CA3AF] flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Powered by Claude AI
                  </p>
                </div>
              </div>

              {/* Right Chat Area */}
              <div className="flex-1 flex flex-col bg-white">
                <div className="h-16 px-6 flex items-center justify-between border-b border-[#E4E4E0]">
                  <h3 className="font-bold text-primary text-lg">Chat with Loop</h3>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 180 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsExpanded(false)}
                    className="w-10 h-10 flex items-center justify-center text-[#6B6B6B] hover:text-foreground hover:bg-muted rounded-xl transition-colors"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.button>
                </div>

                <ScrollArea className="flex-1 p-6">
                  {messages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      >
                        <CompassIcon className="w-24 h-24 text-accent mb-4" />
                      </motion.div>
                      <h3 className="text-3xl font-bold text-primary mb-3">Ready to explore?</h3>
                      <p className="text-muted-foreground max-w-md text-center leading-relaxed">
                        Let's plan your next adventure together. I'm here to help with everything!
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-5 max-w-2xl mx-auto">
                      {messages.map((message, index) => (
                        <MessageBubble
                          key={message.id}
                          message={message}
                          showAvatar={index === 0 || messages[index - 1].type === 'user'}
                          onQuickReply={handleSendMessage}
                        />
                      ))}
                    </div>
                  )}
                </ScrollArea>

                <div className="h-16 px-6 flex items-center gap-3 border-t border-[#E4E4E0]">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                    placeholder="Type your message..."
                    className="flex-1 h-11 bg-[#F9FAFB] border-2 border-[#E4E4E0] focus:border-accent rounded-xl"
                  />
                  <Button
                    onClick={() => handleSendMessage(inputValue)}
                    disabled={!inputValue.trim()}
                    size="icon"
                    className="h-11 w-11 bg-gradient-to-br from-accent to-accent/90 hover:from-accent hover:to-accent shadow-lg"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-5 h-5"
                    >
                      <path d="M22 2L11 13" />
                      <path d="M22 2L15 22L11 13L2 9L22 2z" />
                    </svg>
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
