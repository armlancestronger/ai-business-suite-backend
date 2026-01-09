let leadCounter = 1;

function createTrialLead({ name, email, company, useCase }) {
  const id = `L-${leadCounter++}`;
  return {
    id,
    name,
    email,
    company,
    useCase,
    stage: 'trial',
    nextAction: 'Send onboarding sequence'
  };
}

function handleSalesEmail({ message, prospect }) {
  return {
    channel: 'email',
    prospect: prospect || 'Prospect',
    subject: 'Follow-up on your interest',
    body: `Hi ${prospect || 'there'},\n\n${message || 'Here is a tailored offer for you.'}\n\nBest,\nSales Team`
  };
}

function handleSalesChat({ message, prospect }) {
  return {
    channel: 'chat',
    prospect: prospect || 'Visitor',
    reply: `Got it — ${message || 'your request'} — here’s what I recommend next...`
  };
}

module.exports = { createTrialLead, handleSalesEmail, handleSalesChat };
