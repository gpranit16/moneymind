import { motion } from 'framer-motion';
import { HelpCircle, TrendingUp, Target, Shield, Zap } from 'lucide-react';
import { useState } from 'react';

const FinancialTips = () => {
  const [expandedTip, setExpandedTip] = useState(null);

  const tips = [
    {
      icon: TrendingUp,
      title: 'The Power of Small Savings',
      preview: 'Small daily decisions create massive annual results',
      details: 'Saving ₹100/day = ₹36,500/year. Skipping one ₹400 restaurant meal/week = ₹20,800/year. These small changes compound dramatically over time.',
      color: 'blue',
    },
    {
      icon: Target,
      title: '50-30-20 Rule',
      preview: 'A simple framework for balanced finances',
      details: '50% for needs (rent, groceries, utilities), 30% for wants (entertainment, dining), 20% for savings and debt repayment. Adjust based on your situation.',
      color: 'purple',
    },
    {
      icon: Shield,
      title: 'Emergency Fund First',
      preview: 'Build your financial safety net',
      details: 'Aim for 3-6 months of expenses in easily accessible savings. This protects you from unexpected events and reduces financial stress significantly.',
      color: 'green',
    },
    {
      icon: Zap,
      title: 'Automate Your Savings',
      preview: 'Make saving effortless',
      details: 'Set up automatic transfers to savings on payday. Pay yourself first. What you don\'t see, you won\'t spend. Start with even 10% of income.',
      color: 'orange',
    },
  ];

  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    purple: 'from-purple-500 to-purple-600',
    green: 'from-green-500 to-green-600',
    orange: 'from-orange-500 to-orange-600',
  };

  return (
    <motion.div
      className="glass rounded-2xl p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.0 }}
    >
      <div className="flex items-center gap-2 mb-6">
        <HelpCircle className="text-blue-400" size={24} />
        <h3 className="text-2xl font-semibold">Financial Wisdom</h3>
      </div>

      <div className="space-y-3">
        {tips.map((tip, index) => {
          const Icon = tip.icon;
          const isExpanded = expandedTip === index;

          return (
            <motion.div
              key={index}
              className={`rounded-xl border transition-all cursor-pointer ${
                isExpanded 
                  ? 'bg-white/10 border-white/30' 
                  : 'bg-white/5 border-white/10 hover:bg-white/8'
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 + index * 0.1 }}
              onClick={() => setExpandedTip(isExpanded ? null : index)}
            >
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${colorClasses[tip.color]} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1 flex items-center gap-2">
                      {tip.title}
                      <span className="text-xs text-gray-400">
                        {isExpanded ? '▼' : '▶'}
                      </span>
                    </h4>
                    <p className="text-sm text-gray-300">{tip.preview}</p>
                    
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-3 pt-3 border-t border-white/10"
                      >
                        <p className="text-sm text-gray-400">{tip.details}</p>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30">
        <p className="text-xs text-gray-300">
          💡 <strong>Remember:</strong> Financial wellness is a journey, not a destination. 
          Small consistent actions today lead to financial freedom tomorrow. Start where you are, use what you have.
        </p>
      </div>
    </motion.div>
  );
};

export default FinancialTips;
