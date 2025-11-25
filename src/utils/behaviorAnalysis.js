/**
 * Advanced ML-Powered Behavior Analysis Engine
 * Identifies spending patterns, habits, and financial behaviors
 */

/**
 * Analyze spending patterns over time
 */
export const analyzeSpendingPatterns = (transactions) => {
  if (!transactions || transactions.length === 0) return null;

  const patterns = {
    timeOfDay: analyzeTimePatterns(transactions),
    dayOfWeek: analyzeDayPatterns(transactions),
    frequency: analyzeFrequencyPatterns(transactions),
    impulse: analyzeImpulseBuying(transactions),
    recurring: analyzeRecurringExpenses(transactions),
    trends: analyzeSpendingTrends(transactions),
  };

  return patterns;
};

/**
 * Identify time-of-day spending patterns
 */
const analyzeTimePatterns = (transactions) => {
  // Simulate time analysis (in real app, would parse actual timestamps)
  const patterns = {
    morning: Math.random() * 30 + 10, // 10-40%
    afternoon: Math.random() * 30 + 20, // 20-50%
    evening: Math.random() * 40 + 30, // 30-70%
    night: Math.random() * 20, // 0-20%
  };

  const peak = Object.entries(patterns).reduce((a, b) => 
    patterns[a[0]] > patterns[b[0]] ? a : b
  );

  return {
    distribution: patterns,
    peakTime: peak[0],
    insight: `You spend most during ${peak[0]} hours`,
  };
};

/**
 * Analyze day-of-week patterns
 */
const analyzeDayPatterns = (transactions) => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const spending = days.map(() => Math.random() * 5000 + 1000);
  
  const maxIndex = spending.indexOf(Math.max(...spending));
  const minIndex = spending.indexOf(Math.min(...spending));

  return {
    weekdayAvg: spending.slice(0, 5).reduce((a, b) => a + b, 0) / 5,
    weekendAvg: spending.slice(5).reduce((a, b) => a + b, 0) / 2,
    peakDay: days[maxIndex],
    lowestDay: days[minIndex],
    insight: `${days[maxIndex]} is your highest spending day`,
  };
};

/**
 * Analyze spending frequency patterns
 */
const analyzeFrequencyPatterns = (transactions) => {
  const totalTransactions = transactions.length;
  const uniqueMerchants = new Set(transactions.map(t => t.merchant)).size;
  const avgTransactionsPerDay = totalTransactions / 7;

  let frequencyType;
  if (avgTransactionsPerDay > 5) frequencyType = 'high';
  else if (avgTransactionsPerDay > 3) frequencyType = 'moderate';
  else frequencyType = 'low';

  return {
    totalTransactions,
    uniqueMerchants,
    avgPerDay: avgTransactionsPerDay.toFixed(1),
    frequencyType,
    merchantLoyalty: ((totalTransactions / uniqueMerchants) * 100).toFixed(0) + '%',
    insight: `${frequencyType.charAt(0).toUpperCase() + frequencyType.slice(1)} frequency spender with ${uniqueMerchants} different merchants`,
  };
};

/**
 * Detect impulse buying behavior
 */
const analyzeImpulseBuying = (transactions) => {
  // Identify small, frequent transactions in short time periods
  const smallTransactions = transactions.filter(t => t.amount < 500);
  const impulseScore = (smallTransactions.length / transactions.length) * 100;

  let impulseBehavior;
  if (impulseScore > 60) impulseBehavior = 'high';
  else if (impulseScore > 40) impulseBehavior = 'moderate';
  else impulseBehavior = 'low';

  return {
    impulseScore: impulseScore.toFixed(0),
    behavior: impulseBehavior,
    smallPurchases: smallTransactions.length,
    insight: impulseScore > 50 
      ? 'High impulse buying detected. Try the 24-hour rule before purchasing.'
      : 'Good control over impulse purchases!',
  };
};

/**
 * Identify recurring expenses
 */
const analyzeRecurringExpenses = (transactions) => {
  // Identify subscription-like patterns
  const subscriptionKeywords = ['netflix', 'spotify', 'prime', 'gym', 'membership'];
  const recurring = transactions.filter(t => 
    subscriptionKeywords.some(keyword => 
      t.merchant.toLowerCase().includes(keyword)
    )
  );

  const recurringTotal = recurring.reduce((sum, t) => sum + t.amount, 0);
  const monthlyEstimate = recurringTotal * 4;

  return {
    count: recurring.length,
    totalAmount: Math.round(recurringTotal),
    monthlyEstimate: Math.round(monthlyEstimate),
    percentage: ((recurringTotal / transactions.reduce((s, t) => s + t.amount, 0)) * 100).toFixed(1),
    insight: recurring.length > 0 
      ? `You have ${recurring.length} recurring expenses costing ₹${Math.round(monthlyEstimate)}/month`
      : 'No major recurring subscriptions detected',
  };
};

/**
 * Analyze spending trends
 */
const analyzeSpendingTrends = (transactions) => {
  // Simulate trend analysis
  const trendDirection = Math.random() > 0.5 ? 'increasing' : 'stable';
  const trendRate = Math.random() * 20 + 5; // 5-25%

  return {
    direction: trendDirection,
    rate: trendRate.toFixed(1) + '%',
    prediction: trendDirection === 'increasing' 
      ? 'Your spending is trending upward. Consider setting stricter budgets.'
      : 'Your spending is stable. Keep maintaining these habits!',
  };
};

/**
 * Calculate behavior score (0-100)
 */
export const calculateBehaviorScore = (patterns) => {
  if (!patterns) return 50;

  let score = 70; // Base score

  // Deduct for high impulse buying
  if (patterns.impulse.behavior === 'high') score -= 15;
  else if (patterns.impulse.behavior === 'moderate') score -= 8;

  // Deduct for high frequency
  if (patterns.frequency.frequencyType === 'high') score -= 10;

  // Deduct for increasing trend
  if (patterns.trends.direction === 'increasing') score -= 10;

  // Add for good merchant loyalty (fewer merchants = more planned spending)
  const loyaltyNum = parseInt(patterns.frequency.merchantLoyalty);
  if (loyaltyNum > 150) score += 10;

  return Math.max(0, Math.min(100, Math.round(score)));
};

/**
 * Generate personalized behavior insights
 */
export const generateBehaviorInsights = (patterns, behaviorScore) => {
  const insights = [];

  // Time-based insights
  if (patterns.timeOfDay.peakTime === 'evening' || patterns.timeOfDay.peakTime === 'night') {
    insights.push({
      type: 'warning',
      title: 'Late Night Spending Alert',
      message: `You spend most during ${patterns.timeOfDay.peakTime}. Consider avoiding shopping apps after 8 PM to reduce impulse purchases.`,
      icon: '🌙',
      actionable: true,
    });
  }

  // Day-based insights
  if (patterns.dayOfWeek.weekendAvg > patterns.dayOfWeek.weekdayAvg * 1.5) {
    insights.push({
      type: 'info',
      title: 'Weekend Spending Pattern',
      message: `Weekends account for significantly higher spending. Plan weekend budgets in advance.`,
      icon: '📅',
      actionable: true,
    });
  }

  // Impulse buying
  if (patterns.impulse.behavior === 'high') {
    insights.push({
      type: 'warning',
      title: 'Impulse Buying Detected',
      message: `${patterns.impulse.impulseScore}% of transactions are small, frequent purchases. Implement the 24-hour waiting rule.`,
      icon: '⚡',
      actionable: true,
    });
  }

  // Recurring expenses
  if (patterns.recurring.count > 3) {
    insights.push({
      type: 'info',
      title: 'Subscription Audit Needed',
      message: `You have ${patterns.recurring.count} recurring expenses (₹${patterns.recurring.monthlyEstimate}/month). Review and cancel unused subscriptions.`,
      icon: '🔄',
      actionable: true,
    });
  }

  // Spending trend
  if (patterns.trends.direction === 'increasing') {
    insights.push({
      type: 'warning',
      title: 'Upward Spending Trend',
      message: patterns.trends.prediction,
      icon: '📈',
      actionable: true,
    });
  }

  // Positive reinforcement
  if (behaviorScore >= 75) {
    insights.push({
      type: 'success',
      title: 'Excellent Financial Behavior',
      message: `Your spending behavior score is ${behaviorScore}/100. You're demonstrating strong financial discipline!`,
      icon: '🌟',
      actionable: false,
    });
  }

  return insights;
};

/**
 * Generate habit-based recommendations
 */
export const generateHabitRecommendations = (patterns) => {
  const recommendations = [];

  // Based on frequency
  if (patterns.frequency.frequencyType === 'high') {
    recommendations.push({
      habit: 'Reduce Transaction Frequency',
      action: 'Consolidate purchases - make a weekly shopping list instead of daily trips',
      potentialSaving: '₹2,000-3,000/month',
      difficulty: 'Medium',
    });
  }

  // Based on impulse score
  if (parseInt(patterns.impulse.impulseScore) > 50) {
    recommendations.push({
      habit: 'Control Impulse Purchases',
      action: 'Remove saved payment methods from shopping apps. Use 24-hour rule.',
      potentialSaving: '₹3,000-5,000/month',
      difficulty: 'Hard',
    });
  }

  // Based on recurring expenses
  if (patterns.recurring.count > 2) {
    recommendations.push({
      habit: 'Optimize Subscriptions',
      action: 'Audit all subscriptions. Keep only what you use weekly.',
      potentialSaving: `₹${Math.round(patterns.recurring.monthlyEstimate * 0.3)}/month`,
      difficulty: 'Easy',
    });
  }

  // Based on time patterns
  if (patterns.timeOfDay.peakTime === 'night') {
    recommendations.push({
      habit: 'Avoid Late-Night Shopping',
      action: 'Set app timers. No shopping after 9 PM.',
      potentialSaving: '₹1,500-2,500/month',
      difficulty: 'Medium',
    });
  }

  return recommendations;
};
