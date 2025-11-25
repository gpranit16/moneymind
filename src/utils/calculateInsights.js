import { groupByCategory, calculateTotal } from './parseMessages';

/**
 * Calculate insights and recommendations from transactions
 * @param {Array} transactions - Array of transaction objects
 * @returns {Object} - Insights object with recommendations, predictions, and stats
 */
export const calculateInsights = (transactions) => {
  if (!transactions || transactions.length === 0) {
    return {
      recommendations: [],
      predictions: {},
      stats: {},
      alerts: [],
    };
  }

  const totalSpend = calculateTotal(transactions);
  const categoryData = groupByCategory(transactions);
  const transactionCount = transactions.length;

  // Calculate category percentages
  const categoryPercentages = {};
  categoryData.forEach(cat => {
    categoryPercentages[cat.category] = (cat.total / totalSpend) * 100;
  });

  // Generate recommendations based on spending patterns
  const recommendations = [];
  const alerts = [];

  // Food spending analysis with actionable insights
  const foodPercent = categoryPercentages['Food'] || 0;
  const foodAmount = categoryData.find(c => c.category === 'Food')?.total || 0;
  const potentialSavings = Math.round(foodAmount * 0.3); // 30% potential savings
  
  if (foodPercent > 40) {
    recommendations.push({
      type: 'warning',
      category: 'Food',
      message: `High food spending detected (${foodPercent.toFixed(1)}%). Cooking at home could save you ₹${potentialSavings.toLocaleString()}/month. Try meal prepping on weekends!`,
      icon: '🍽️',
      savings: potentialSavings,
    });
    alerts.push({
      type: 'high',
      message: 'Food expenses are above healthy threshold',
    });
  } else if (foodPercent > 25) {
    recommendations.push({
      type: 'info',
      category: 'Food',
      message: `Your food spending is at ${foodPercent.toFixed(1)}%. Consider the 70-30 rule: 70% home cooking, 30% dining out for a balanced approach.`,
      icon: '🍽️',
    });
  } else if (foodPercent > 0) {
    recommendations.push({
      type: 'success',
      category: 'Food',
      message: `Great job! Your food spending (${foodPercent.toFixed(1)}%) is well-controlled. You're making smart choices!`,
      icon: '🍽️',
    });
  }

  // Shopping spending analysis with practical tips
  const shoppingPercent = categoryPercentages['Shopping'] || 0;
  const shoppingAmount = categoryData.find(c => c.category === 'Shopping')?.total || 0;
  
  if (shoppingPercent > 30) {
    recommendations.push({
      type: 'warning',
      category: 'Shopping',
      message: `Shopping is ${shoppingPercent.toFixed(1)}% of your spending (₹${Math.round(shoppingAmount).toLocaleString()}). Try the 24-hour rule: wait a day before non-essential purchases.`,
      icon: '🛍️',
    });
    alerts.push({
      type: 'high',
      message: 'Shopping expenses are quite high',
    });
  } else if (shoppingPercent > 20) {
    recommendations.push({
      type: 'info',
      category: 'Shopping',
      message: `Moderate shopping at ${shoppingPercent.toFixed(1)}%. Consider using price comparison apps and waiting for sales to maximize value.`,
      icon: '🛍️',
    });
  }

  // Transport spending analysis
  const transportPercent = categoryPercentages['Transport'] || 0;
  if (transportPercent > 20) {
    recommendations.push({
      type: 'info',
      category: 'Transport',
      message: `Transport costs are ${transportPercent.toFixed(1)}% of spending. Consider carpooling or public transport passes.`,
      icon: '🚗',
    });
  }

  // Entertainment spending analysis
  const entertainmentPercent = categoryPercentages['Entertainment'] || 0;
  if (entertainmentPercent > 15) {
    recommendations.push({
      type: 'info',
      category: 'Entertainment',
      message: `Entertainment spending is ${entertainmentPercent.toFixed(1)}%. Make sure it aligns with your priorities.`,
      icon: '🎬',
    });
  }

  // General recommendations
  if (recommendations.length === 0) {
    recommendations.push({
      type: 'success',
      category: 'Overall',
      message: 'Your spending looks balanced! Keep maintaining good financial habits.',
      icon: '✅',
    });
  }

  // Calculate total potential savings
  let totalPotentialSavings = 0;
  recommendations.forEach(rec => {
    if (rec.savings) totalPotentialSavings += rec.savings;
  });

  // Add meaningful savings recommendations
  if (totalPotentialSavings > 0) {
    recommendations.push({
      type: 'tip',
      category: 'Savings',
      message: `💡 Smart Tip: By optimizing your spending habits, you could save up to ₹${totalPotentialSavings.toLocaleString()} per month!`,
      icon: '💰',
    });
  } else {
    recommendations.push({
      type: 'tip',
      category: 'Savings',
      message: 'Follow the 50-30-20 rule: 50% needs, 30% wants, 20% savings. Start small - even ₹100/day = ₹36,500/year!',
      icon: '💰',
    });
  }
  
  // Add emergency fund recommendation
  const monthlySpend = totalSpend * 4;
  const emergencyFundTarget = monthlySpend * 6; // 6 months expenses
  recommendations.push({
    type: 'tip',
    category: 'Emergency Fund',
    message: `💼 Build an emergency fund of ₹${Math.round(emergencyFundTarget).toLocaleString()} (6 months of expenses) for financial security.`,
    icon: '🛡️',
  });

  // Predictions
  const averagePerTransaction = totalSpend / transactionCount;
  const estimatedMonthlySpend = totalSpend * 4; // Assuming weekly data
  const estimatedYearlySpend = totalSpend * 52; // Assuming weekly data

  const predictions = {
    estimatedMonthly: Math.round(estimatedMonthlySpend),
    estimatedYearly: Math.round(estimatedYearlySpend),
    averageTransaction: Math.round(averagePerTransaction),
    topCategory: categoryData[0]?.category || 'N/A',
    topCategoryAmount: Math.round(categoryData[0]?.total || 0),
  };

  // Stats
  const stats = {
    totalSpend: Math.round(totalSpend),
    transactionCount: transactionCount,
    categoriesCount: categoryData.length,
    averagePerDay: Math.round(totalSpend / 7), // Assuming weekly data
    largestTransaction: Math.max(...transactions.map(t => t.amount)),
    smallestTransaction: Math.min(...transactions.map(t => t.amount)),
  };

  // Budget suggestions
  const budgetSuggestions = [
    {
      category: 'Food',
      suggested: Math.round(estimatedMonthlySpend * 0.25),
      reason: 'Recommended 25% of monthly budget',
    },
    {
      category: 'Shopping',
      suggested: Math.round(estimatedMonthlySpend * 0.15),
      reason: 'Recommended 15% of monthly budget',
    },
    {
      category: 'Entertainment',
      suggested: Math.round(estimatedMonthlySpend * 0.10),
      reason: 'Recommended 10% of monthly budget',
    },
  ];

  return {
    recommendations,
    predictions,
    stats,
    alerts,
    categoryPercentages,
    budgetSuggestions,
  };
};

/**
 * Calculate budget progress
 */
export const calculateBudgetProgress = (totalSpend, monthlyBudget) => {
  if (!monthlyBudget || monthlyBudget === 0) {
    return {
      percentage: 0,
      remaining: 0,
      status: 'not-set',
    };
  }

  const percentage = (totalSpend / monthlyBudget) * 100;
  const remaining = monthlyBudget - totalSpend;

  let status = 'good';
  if (percentage >= 100) {
    status = 'exceeded';
  } else if (percentage >= 80) {
    status = 'warning';
  }

  return {
    percentage: Math.min(percentage, 100),
    remaining,
    status,
    spent: totalSpend,
  };
};
