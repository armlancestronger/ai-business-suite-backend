function generateCampaign({ message, channel }) {
  const base = message || 'Your product solves painful problems.';
  const ch = channel || 'email';

  return {
    channel: ch,
    headline: 'Unlock your next growth lever',
    body: `${base}\n\nHere’s why now is the perfect time to act.`,
    cta: 'Start your free trial today',
    suggestedChannels: ['email', 'social', 'in-app']
  };
}

module.exports = { generateCampaign };
