function getMetric({ metric, range }) {
  const m = metric || 'tickets_per_day';
  const r = range || '7d';
  return {
    metric: m,
    range: r,
    value: 42,
    trend: 'up',
    commentary: `Metric ${m} over ${r} is trending positively.`
  };
}

module.exports = { getMetric };
