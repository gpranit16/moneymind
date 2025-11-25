import { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, TrendingDown, Lightbulb } from 'lucide-react';
import { calculateBudgetProgress } from '../utils/calculateInsights';

const BudgetPlanner = ({ totalSpend, insights }) => {
  const [monthlyBudget, setMonthlyBudget] = useState('');
  const budgetProgress = calculateBudgetProgress(totalSpend * 4, parseFloat(monthlyBudget) || 0);

  const getProgressColor = () => {
    if (budgetProgress.status === 'exceeded') return 'bg-red-500';
    if (budgetProgress.status === 'warning') return 'bg-orange-500';
    return 'bg-green-500';
  };

  const goals = [
    {
      icon: '🎯',
      title: 'Track Every Rupee',
      description: 'Review spending weekly. Awareness is the first step to control.',
      actionable: true,
    },
    {
      icon: '💰',
      title: 'Emergency Fund First',
      description: `Build ₹${Math.round((totalSpend * 4) * 3).toLocaleString()} (3-month buffer) before investing`,
      actionable: true,
    },
    {
      icon: '📊',
      title: `Optimize ${insights.predictions?.topCategory || 'Top Category'}`,
      description: `Your highest expense. Small changes = big savings over time`,
      actionable: true,
    },
    {
      icon: '🔔',
      title: 'Set Spending Alerts',
      description: 'Get notified when you cross 80% of category budgets',
      actionable: false,
    },
    {
      icon: '📅',
      title: 'Monthly Financial Review',
      description: 'Last Sunday of every month - review, reflect, and adjust',
      actionable: true,
    },
  ];

  return (
    <motion.div
      className="glass rounded-2xl p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7, duration: 0.5 }}
    >
      <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
        <Target size={24} />
        Budget Planner
      </h3>

      {/* Budget Input */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Set Monthly Budget
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">₹</span>
          <input
            type="number"
            value={monthlyBudget}
            onChange={(e) => setMonthlyBudget(e.target.value)}
            placeholder="Enter your monthly budget"
            className="w-full pl-10 pr-4 py-3 bg-black/30 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
          />
        </div>
      </div>

      {/* Budget Progress */}
      {monthlyBudget && parseFloat(monthlyBudget) > 0 && (
        <motion.div
          className="mb-6 p-4 rounded-xl bg-white/5"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Budget Usage</span>
            <span className="text-sm font-bold">
              {budgetProgress.percentage.toFixed(1)}%
            </span>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden mb-3">
            <motion.div
              className={`h-full ${getProgressColor()}`}
              initial={{ width: 0 }}
              animate={{ width: `${budgetProgress.percentage}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-gray-400">
              Spent: ₹{(totalSpend * 4).toLocaleString()}
            </span>
            {budgetProgress.remaining > 0 ? (
              <span className="text-green-400">
                Remaining: ₹{budgetProgress.remaining.toLocaleString()}
              </span>
            ) : (
              <span className="text-red-400">
                Over by: ₹{Math.abs(budgetProgress.remaining).toLocaleString()}
              </span>
            )}
          </div>

          {/* Status Message */}
          <div className="mt-3 p-3 rounded-lg bg-white/5">
            {budgetProgress.status === 'exceeded' && (
              <p className="text-sm text-red-400">⚠️ Budget exceeded! Consider reducing spending.</p>
            )}
            {budgetProgress.status === 'warning' && (
              <p className="text-sm text-orange-400">⚠️ Approaching budget limit. Be mindful of spending.</p>
            )}
            {budgetProgress.status === 'good' && (
              <p className="text-sm text-green-400">✅ On track! Keep up the good work.</p>
            )}
          </div>
        </motion.div>
      )}

      {/* Budget Suggestions */}
      {insights.budgetSuggestions && (
        <div className="mb-6 p-4 rounded-xl bg-blue-500/10 border border-blue-500/30">
          <h4 className="font-semibold mb-3 flex items-center gap-2 text-sm">
            <Lightbulb size={16} />
            Suggested Category Budgets
          </h4>
          <div className="space-y-2">
            {insights.budgetSuggestions.map((suggestion, index) => (
              <div key={index} className="flex justify-between items-center text-sm">
                <span className="text-gray-300">{suggestion.category}</span>
                <span className="font-semibold">₹{suggestion.suggested.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Financial Goals */}
      <div>
        <h4 className="font-semibold mb-4 flex items-center gap-2">
          <TrendingDown size={18} />
          Action Plan for Financial Wellness
        </h4>
        <div className="space-y-3">
          {goals.map((goal, index) => (
            <motion.div
              key={index}
              className={`flex items-start gap-3 p-3 rounded-xl transition-all cursor-pointer ${
                goal.actionable 
                  ? 'bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 hover:border-blue-500/50' 
                  : 'bg-white/5 hover:bg-white/10'
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              whileHover={{ x: 5 }}
            >
              <span className="text-2xl">{goal.icon}</span>
              <div className="flex-1">
                <h5 className="font-semibold text-sm mb-1 flex items-center gap-2">
                  {goal.title}
                  {goal.actionable && <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">Action Item</span>}
                </h5>
                <p className="text-xs text-gray-400">{goal.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default BudgetPlanner;
