let ticketCounter = 1;

function createTicket({ message, channel }) {
  const id = `T-${ticketCounter++}`;
  const summary = message || 'No description provided.';
  return {
    id,
    status: 'open',
    channel: channel || 'ui',
    summary,
    nextAction: 'Assign to support agent',
    slaMinutes: 60
  };
}

module.exports = { createTicket };
