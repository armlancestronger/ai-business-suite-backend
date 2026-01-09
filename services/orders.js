function getOrderStatus({ orderId }) {
  if (!orderId) {
    return { error: 'orderId is required' };
  }
  return {
    orderId,
    status: 'shipped',
    etaDays: 3,
    trackingUrl: `https://tracking.example.com/${orderId}`
  };
}

module.exports = { getOrderStatus };
