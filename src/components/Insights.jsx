import { motion } from 'framer-motion';
import { AlertCircle, TrendingUp, Lightbulb, CheckCircle } from 'lucide-react';

const Insights = ({ insights }) => {
  const { recommendations, predictions } = insights;

  const iconMap = {
    warning: AlertCircle,
    info: TrendingUp,
    tip: Lightbulb,
    success: CheckCircle,
  };

  const colorMap = {
    warning: 'border-orange-500/50 bg-orange-500/10',
    info: 'border-blue-500/50 bg-blue-500/10',
    tip: 'border-purple-500/50 bg-purple-500/10',
    success: 'border-green-500/50 bg-green-500/10',
  };

  return (
    <motion.div
      className="glass rounded-2xl p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.5 }}
    >
      <h3 className="text-2xl font-semibold mb-6">💡 Smart Insights</h3>

      {/* Predictions */}
      <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30">
        <h4 className="font-semibold mb-3 flex items-center gap-2">
          <TrendingUp size={20} />
          Financial Projections & Context
        </h4>
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-300 mb-1">Estimated Monthly Spend</p>
            <p className="text-2xl font-bold text-blue-400">₹{predictions.estimatedMonthly?.toLocaleString()}</p>
            <p className="text-xs text-gray-400 mt-1">Based on current pattern</p>
          </div>
          <div>
            <p className="text-gray-300 mb-1">Top Spending Category</p>
            <p className="text-2xl font-bold text-purple-400">{predictions.topCategory}</p>
            <p className="text-xs text-gray-400 mt-1">₹{predictions.topCategoryAmount?.toLocaleString()} spent here</p>
          </div>
        </div>
        
        {/* Add comparison context */}
        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-xs text-gray-300 mb-2">📊 <strong>Did you know?</strong></p>
          <p className="text-xs text-gray-400">
            Average Indian household spends ~₹25,000-40,000/month. Financial experts recommend: 
            50% essentials, 30% lifestyle, 20% savings/investments.
          </p>
        </div>
      </div>

      {/* Recommendations */}
      <div className="space-y-3">
        <h4 className="font-semibold mb-3">Recommendations</h4>
        {recommendations.map((rec, index) => {
          const Icon = iconMap[rec.type];
          return (
            <motion.div
              key={index}
              className={`p-4 rounded-xl border ${colorMap[rec.type]}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <div className="flex items-start gap-3">
                <div className="text-2xl">{rec.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon size={16} />
                    <span className="font-semibold text-sm">{rec.category}</span>
                  </div>
                  <p className="text-sm text-gray-300">{rec.message}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Stats */}
      <div className="mt-6 pt-6 border-t border-white/10">
        <h4 className="font-semibold mb-3 text-sm">Your Spending Snapshot</h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-500/5">
            <p className="text-sm text-gray-400">Avg Transaction</p>
            <p className="text-xl font-bold">₹{predictions.averageTransaction?.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">Per purchase</p>
          </div>
          <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/5">
            <p className="text-sm text-gray-400">Yearly Projection</p>
            <p className="text-xl font-bold">₹{(predictions.estimatedYearly/1000).toFixed(0)}K</p>
            <p className="text-xs text-gray-500 mt-1">If trend continues</p>
          </div>
        </div>
        
        {/* Add motivational context */}
        <div className="mt-4 p-3 rounded-lg bg-green-500/10 border border-green-500/30">
          <p className="text-xs text-green-300">
            💡 <strong>Smart Money Tip:</strong> Even saving ₹200/day = ₹73,000/year. 
            Small daily decisions create big annual results!
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default Insights;
