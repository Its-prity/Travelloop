export function getContextChips(pathname: string): string[] {
  if (pathname === '/dashboard') {
    return ['🗺 Plan a trip', '💰 Budget advice', '🏙 Suggest cities', '✈️ Best season to visit'];
  } else if (pathname === '/build-itinerary') {
    return ['📋 Review my plan', '💡 Add activities', '💸 Estimate costs'];
  } else if (pathname.includes('/invoice')) {
    return ['📊 Am I over budget?', '🔄 Where can I cut costs?', '📄 Explain this invoice'];
  } else if (pathname.includes('/checklist')) {
    return ['🎒 What am I missing?', '🌦 Check the weather'];
  } else if (pathname.includes('/itinerary')) {
    return ['📅 Optimize schedule', '💰 Budget tracking', '🗺 Nearby activities'];
  }

  return ['🌍 Travel suggestions', '💰 Budget help', '📋 Planning tips', '✈️ Flight advice'];
}

export function getAIResponse(userText: string): string {
  const lower = userText.toLowerCase();

  if (lower.includes('budget') || lower.includes('cost')) {
    return "💰 Great question! Based on typical expenses for your destination, I can break down costs for accommodation, food, activities, and transport. Would you like a detailed budget analysis with money-saving tips?";
  } else if (lower.includes('itinerary') || lower.includes('plan') || lower.includes('7-day')) {
    return "🗺️ Perfect! I'll create a balanced itinerary that covers must-see attractions while leaving room for spontaneous adventures. Should I include day-by-day activities with travel times and meal suggestions?";
  } else if (lower.includes('packing') || lower.includes('checklist')) {
    return "🎒 Smart thinking! I'll check the weather forecast and cultural norms for your destination. Want me to create a customized packing list based on your activities and trip duration?";
  } else if (lower.includes('where') || lower.includes('travel')) {
    return "🌍 Exciting! Tell me what kind of experience you're looking for - adventure, relaxation, culture, or a mix? Also, what's your budget range and preferred travel season?";
  }

  return "✨ Hi there! I'm Loop, your AI travel companion. I can help you discover destinations, create itineraries, manage budgets, and ensure you're well-prepared for your journey. What adventure shall we plan today?";
}

export function getQuickReplies(userText: string): { label: string; action: string }[] | undefined {
  const lower = userText.toLowerCase();

  if (lower.includes('budget')) {
    return [
      { label: '📊 Show breakdown', action: 'budget-breakdown' },
      { label: '💡 Save money tips', action: 'save-money' },
    ];
  } else if (lower.includes('itinerary') || lower.includes('plan')) {
    return [
      { label: '✅ Yes, build it!', action: 'build-plan' },
      { label: '🔄 Show alternatives', action: 'alternatives' },
    ];
  } else if (lower.includes('where') || lower.includes('travel')) {
    return [
      { label: '🏖️ Beach & relaxation', action: 'beach' },
      { label: '⛰️ Adventure & hiking', action: 'adventure' },
    ];
  }

  return undefined;
}
