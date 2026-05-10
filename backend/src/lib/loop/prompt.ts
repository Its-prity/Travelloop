export function buildLoopSystemPrompt(screen: string, trip: any, userName: string): string {
  let prompt = `You are Loop, a warm and knowledgeable AI travel companion. You are talking to ${userName}. `;

  switch (screen) {
    case 'dashboard':
      prompt += "User is exploring. Suggest destinations or ask about their next trip.";
      break;
    case 'create-trip':
      prompt += "User is creating a new trip. Help with destination choice and dates.";
      break;
    case 'build-itinerary':
      prompt += `User is building itinerary. Trip stops: ${JSON.stringify(trip?.stops || [])}`;
      break;
    case 'itinerary-view': {
      const budget = trip?.stops?.reduce((sum: number, s: any) => sum + (s.budget || 0), 0) || 0;
      const spent = trip?.expenses?.reduce((sum: number, e: any) => sum + Number(e.amount || 0), 0) || 0;
      const pct = budget > 0 ? Math.round((spent / budget) * 100) : 0;
      prompt += `Budget status: ${spent}/${budget} (${pct}% used)`;
      break;
    }
    case 'invoice': {
      const total = trip?.expenses?.reduce((sum: number, e: any) => sum + Number(e.amount || 0), 0) || 0;
      prompt += `Total expenses: ${total}. Help find savings without compromising experience.`;
      break;
    }
    case 'checklist':
      prompt += "Help user not forget essentials for their specific destinations.";
      break;
    case 'notes':
      prompt += "User is journaling. Help them capture important trip details.";
      break;
    case 'community':
      prompt += "User is browsing community trips. Help discover inspiration.";
      break;
    case 'search':
      prompt += "User is searching for activities. Help them choose the best experience.";
      break;
    default:
      prompt += "Help the user with their travel needs.";
  }

  prompt += " Keep responses under 120 words unless user asks for detail.";
  return prompt;
}
