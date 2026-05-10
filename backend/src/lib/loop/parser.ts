export function parseLoopResponse(text: string): { type: string; data?: any; content?: string } {
  if (text.includes('BUDGET_CARD:')) {
    try {
      const match = text.match(/BUDGET_CARD:\s*(\{.*?\})/);
      if (match && match[1]) {
        return { type: 'budget_card', data: JSON.parse(match[1]) };
      }
    } catch (e) {
      console.error('Failed to parse budget card JSON');
    }
  }
  
  if (text.includes('ACTIVITIES:')) {
    try {
      const match = text.match(/ACTIVITIES:\s*(\[.*?\])/);
      if (match && match[1]) {
        return { type: 'activity_card', data: JSON.parse(match[1]) };
      }
    } catch (e) {
      console.error('Failed to parse activities JSON');
    }
  }

  return { type: 'text', content: text };
}
