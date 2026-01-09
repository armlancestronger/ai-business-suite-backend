function createReturn({ orderId, reason }) {
  if (!orderId) {
    return { error: 'orderId is required' };
  }
  return {
    returnId: `R-${orderId}`,
    orderId,
    status: 'pending_approval',
    reason: reason || 'Not specified',
    nextAction: 'Agent review'
  };
}

module.exports = { createReturn };
