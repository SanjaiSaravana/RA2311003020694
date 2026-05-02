export const TYPE_WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1
};

export const calculatePriority = (notification) => {
  const weight = TYPE_WEIGHTS[notification.type] || 0;
  
  // Parse timestamp
  let epochMs = 0;
  try {
    const tsStr = notification.timestamp.replace('Z', '+00:00');
    epochMs = new Date(tsStr).getTime();
  } catch (e) {
    epochMs = 0;
  }
  
  // Priority formula: (typeWeight * 1e12) + timestamp
  // Using epoch milliseconds perfectly fits 1e12 spacing (current MS epoch is ~1.7e12)
  return (weight * 1e12) + epochMs;
};
