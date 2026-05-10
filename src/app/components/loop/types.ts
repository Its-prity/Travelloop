export interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  quickReplies?: { label: string; action: string }[];
  card?: 'budget' | 'activity';
}

export interface ContextChip {
  emoji: string;
  text: string;
}
