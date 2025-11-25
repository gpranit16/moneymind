/**
 * Financial Risk Assessment Engine
 * Evaluates financial health based on spending vs income patterns
 */

/**
 * Assess financial risk level
 * @param {number} totalSpend - Total spending amount
 * @param {number} estimatedIncome - User's estimated monthly income
 * @returns {Object} Risk assessment with score and recommendations
 */
export const assessFinancialRisk = (totalSpend, estimatedIncome = null) => {
  // If no income provided, estimate based on spending patterns
  const monthlySpend = totalSpend * 4; // Assuming weekly data
  const assumedIncome = estimatedIncome || estimateIncomeFromSpending(monthlySpend);

  const spendingRatio = (monthlySpend / assumedIncome) * 100;
  const savingsRate = 100 - spendingRatio;

  // Calculate risk score (0-100, higher = more risk)
  let riskScore = 0;
  let riskLevel = '';
  let riskColor = '';

  if (spendingRatio >= 95) {
    riskScore = 90;
    riskLevel = 'CRITICAL';
    riskColor = 'red';
  } else if (spendingRatio >= 80) {
    riskScore = 70;
    riskLevel = 'HIGH';
    riskColor = 'orange';
  } else if (spendingRatio >= 70) {
    riskScore = 50;
    riskLevel = 'MODERATE';
    riskColor = 'yellow';
  } else if (spendingRatio >= 50) {
    riskScore = 30;
    riskLevel = 'LOW';
    riskColor = 'green';
  } else {
    riskScore = 10;
    riskLevel = 'MINIMAL';
    riskColor = 'blue';
  }

  return {
    riskScore,
    riskLevel,
    riskColor,
    spendingRatio: spendingRatio.toFixed(1),
    savingsRate: savingsRate.toFixed(1),
    monthlySpend,
    estimatedIncome: assumedIncome,
    assessment: generateRiskAssessment(riskLevel, spendingRatio, savingsRate),
  };
};

/**
 * Estimate income based on spending patterns
 */
const estimateIncomeFromSpending = (monthlySpend) => {
  // Assume healthy spending is 70% of income
  return Math.round(monthlySpend / 0.7);
};

/**
 * Generate detailed risk assessment
 */
const generateRiskAssessment = (riskLevel, spendingRatio, savingsRate) => {
  const assessments = {
    CRITICAL: {
      title: '⚠️ Critical Financial Risk',
      message: `You're spending ${spendingRatio.toFixed(0)}% of your income. This is unsustainable and may lead to debt.`,
      urgency: 'IMMEDIATE ACTION REQUIRED',
      consequences: [
        'Depleting savings rapidly',
        'Risk of debt accumulation',
        'No emergency buffer',
        'Financial stress and anxiety',
      ],
      actions: [
        'Cut non-essential spending by 50% immediately',
        'Cancel all unnecessary subscriptions today',
        'Create emergency budget plan',
        'Consider additional income sources',
      ],
    },
    HIGH: {
      title: '⚠️ High Financial Risk',
      message: `Spending ${spendingRatio.toFixed(0)}% of income leaves minimal savings. One emergency could cause financial distress.`,
      urgency: 'ACTION NEEDED SOON',
      consequences: [
        'Very low savings accumulation',
        'Vulnerable to emergencies',
        'Limited financial flexibility',
        'Stress during unexpected expenses',
      ],
      actions: [
        'Reduce spending to 70% of income',
        'Build 3-month emergency fund',
        'Review and cut unnecessary expenses',
        'Set up automatic savings',
      ],
    },
    MODERATE: {
      title: '⚡ Moderate Financial Risk',
      message: `Spending ${spendingRatio.toFixed(0)}% of income. You're saving, but there's room for improvement.`,
      urgency: 'IMPROVEMENT RECOMMENDED',
      consequences: [
        'Slow wealth building',
        'Limited investment capacity',
        'Moderate emergency buffer',
        'Financial goals may take longer',
      ],
      actions: [
        'Target 60-65% spending ratio',
        'Increase emergency fund to 6 months',
        'Start investing surplus',
        'Optimize spending categories',
      ],
    },
    LOW: {
      title: '✅ Low Financial Risk',
      message: `Spending ${spendingRatio.toFixed(0)}% of income. Good job! You're building financial security.`,
      urgency: 'MAINTAIN & OPTIMIZE',
      consequences: [
        'Building emergency fund',
        'Room for investments',
        'Financial flexibility',
        'Reduced money stress',
      ],
      actions: [
        'Maintain current habits',
        'Diversify investments',
        'Consider long-term goals',
        'Review annually',
      ],
    },
    MINIMAL: {
      title: '🌟 Minimal Financial Risk',
      message: `Excellent! Spending only ${spendingRatio.toFixed(0)}% of income. You're in great financial shape.`,
      urgency: 'OPTIMIZE INVESTMENTS',
      consequences: [
        'Strong emergency fund',
        'High investment capacity',
        'Financial independence path',
        'Wealth building opportunity',
      ],
      actions: [
        'Maximize tax-advantaged accounts',
        'Diversify investment portfolio',
        'Consider early retirement planning',
        'Mentor others on financial wellness',
      ],
    },
  };

  return assessments[riskLevel];
};

/**
 * Generate automated risk scorecard
 */
export const generateRiskScorecard = (riskAssessment, transactions, categoryData) => {
  const scorecard = {
    overall: {
      score: riskAssessment.riskScore,
      grade: getGradeFromScore(100 - riskAssessment.riskScore),
      status: riskAssessment.riskLevel,
    },
    categories: {
      spendingControl: assessSpendingControl(riskAssessment.spendingRatio),
      savingsRate: assessSavingsRate(riskAssessment.savingsRate),
      categoryBalance: assessCategoryBalance(categoryData),
      emergencyReadiness: assessEmergencyReadiness(riskAssessment.savingsRate),
      debtRisk: assessDebtRisk(riskAssessment.spendingRatio),
    },
    timeline: {
      current: 'Week 1',
      emergencyFundTarget: calculateEmergencyFundTimeline(riskAssessment),
      debtFreeTarget: calculateDebtFreeTimeline(riskAssessment),
    },
  };

  return scorecard;
};

/**
 * Convert score to letter grade
 */
const getGradeFromScore = (score) => {
  if (score >= 90) return 'A+';
  if (score >= 85) return 'A';
  if (score >= 80) return 'A-';
  if (score >= 75) return 'B+';
  if (score >= 70) return 'B';
  if (score >= 65) return 'B-';
  if (score >= 60) return 'C+';
  if (score >= 55) return 'C';
  if (score >= 50) return 'C-';
  if (score >= 45) return 'D';
  return 'F';
};

/**
 * Assess spending control
 */
const assessSpendingControl = (spendingRatio) => {
  const score = Math.max(0, 100 - spendingRatio);
  return {
    score: Math.round(score),
    grade: getGradeFromScore(score),
    status: score >= 70 ? 'Good' : score >= 50 ? 'Fair' : 'Poor',
  };
};

/**
 * Assess savings rate
 */
const assessSavingsRate = (savingsRate) => {
  const score = Math.min(100, savingsRate * 2); // 50% savings = 100 score
  return {
    score: Math.round(score),
    grade: getGradeFromScore(score),
    status: savingsRate >= 30 ? 'Excellent' : savingsRate >= 20 ? 'Good' : savingsRate >= 10 ? 'Fair' : 'Poor',
  };
};

/**
 * Assess category balance
 */
const assessCategoryBalance = (categoryData) => {
  if (!categoryData || categoryData.length === 0) return { score: 50, grade: 'C', status: 'Unknown' };
  
  const topCategoryPercent = (categoryData[0].total / categoryData.reduce((sum, c) => sum + c.total, 0)) * 100;
  const score = Math.max(0, 100 - topCategoryPercent * 1.5);
  
  return {
    score: Math.round(score),
    grade: getGradeFromScore(score),
    status: topCategoryPercent < 40 ? 'Balanced' : topCategoryPercent < 60 ? 'Moderate' : 'Concentrated',
  };
};

/**
 * Assess emergency readiness
 */
const assessEmergencyReadiness = (savingsRate) => {
  const score = Math.min(100, savingsRate * 3); // 33% savings = 100 score for emergency
  return {
    score: Math.round(score),
    grade: getGradeFromScore(score),
    status: savingsRate >= 25 ? 'Ready' : savingsRate >= 15 ? 'Building' : 'At Risk',
  };
};

/**
 * Assess debt risk
 */
const assessDebtRisk = (spendingRatio) => {
  const score = Math.max(0, 150 - spendingRatio * 1.5);
  return {
    score: Math.round(score),
    grade: getGradeFromScore(score),
    status: spendingRatio < 60 ? 'Low Risk' : spendingRatio < 80 ? 'Moderate Risk' : 'High Risk',
  };
};

/**
 * Calculate emergency fund timeline
 */
const calculateEmergencyFundTimeline = (riskAssessment) => {
  const monthlySavings = (riskAssessment.estimatedIncome * riskAssessment.savingsRate) / 100;
  const emergencyFundTarget = riskAssessment.monthlySpend * 6; // 6 months expenses
  
  if (monthlySavings <= 0) return '∞ (Not saving currently)';
  
  const months = Math.ceil(emergencyFundTarget / monthlySavings);
  return months > 24 ? '2+ years' : months > 12 ? `${Math.round(months/12)} year${months > 18 ? 's' : ''}` : `${months} months`;
};

/**
 * Calculate debt-free timeline
 */
const calculateDebtFreeTimeline = (riskAssessment) => {
  if (riskAssessment.spendingRatio < 100) {
    return 'No debt projected';
  }
  
  return 'Risk of accumulating debt - action needed';
};

/**
 * Generate risk-based alerts
 */
export const generateRiskAlerts = (riskAssessment) => {
  const alerts = [];

  if (riskAssessment.riskLevel === 'CRITICAL' || riskAssessment.riskLevel === 'HIGH') {
    alerts.push({
      severity: 'high',
      title: 'Urgent: Financial Risk Detected',
      message: `Your spending is ${riskAssessment.spendingRatio}% of estimated income. Immediate action required.`,
      action: 'View Risk Scorecard',
    });
  }

  if (parseFloat(riskAssessment.savingsRate) < 10) {
    alerts.push({
      severity: 'high',
      title: 'Low Savings Rate',
      message: `You're saving only ${riskAssessment.savingsRate}% of income. Aim for at least 20%.`,
      action: 'Create Savings Plan',
    });
  }

  if (parseFloat(riskAssessment.spendingRatio) > 90) {
    alerts.push({
      severity: 'critical',
      title: 'Spending Exceeds Safe Limits',
      message: 'You may be depleting savings or accumulating debt. Emergency budget needed.',
      action: 'Emergency Budget Plan',
    });
  }

  return alerts;
};
