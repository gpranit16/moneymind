import { motion } from 'framer-motion';
import { Target, CheckCircle2, ArrowRight } from 'lucide-react';

const HabitRecommendations = ({ recommendations }) => {
  if (!recommendations || recommendations.length === 0) return null;

  const getDifficultyColor = (difficulty) => {
    const colors = {
      easy: 'text-green-400 bg-green-500/20',
      moderate: 'text-yellow-400 bg-yellow-500/20',
      hard: 'text-orange-400 bg-orange-500/20'
    };
    return colors[difficulty] || 'text-gray-400 bg-gray-500/20';
  };

  return (
    <motion.div
      className="glass rounded-2xl p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
    >
      <div className="flex items-center gap-2 mb-6">
        <Target className="text-green-400" size={24} />
        <h3 className="text-2xl font-semibold">Smart Goals & Habit Changes</h3>
      </div>

      <div className="space-y-4">
        {recommendations.map((rec, idx) => (
          <motion.div
            key={idx}
            className="p-5 rounded-xl bg-gradient-to-r from-white/5 to-white/10 border border-white/10 hover:border-white/20 transition-all"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + idx * 0.1 }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="text-green-400" size={18} />
                  <h4 className="font-semibold text-lg">{rec.habit}</h4>
                </div>
                <p className="text-sm text-gray-300 mb-3">{rec.action}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getDifficultyColor(rec.difficulty)}`}>
                {rec.difficulty}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/10">
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">Potential Monthly Saving</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-green-400">₹{rec.potentialSaving}</span>
                <ArrowRight className="text-green-400" size={16} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Total Potential Savings */}
      <div className="mt-6 p-6 rounded-xl bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-500/30">
        <div className="text-center">
          <p className="text-sm text-gray-300 mb-2">Total Monthly Savings Potential</p>
          <div className="text-4xl font-bold text-green-400 mb-2">
            ₹{recommendations.reduce((sum, r) => sum + r.potentialSaving, 0).toLocaleString('en-IN')}
          </div>
          <p className="text-xs text-gray-400">
            That's ₹{(recommendations.reduce((sum, r) => sum + r.potentialSaving, 0) * 12).toLocaleString('en-IN')} per year!
          </p>
        </div>
      </div>

      {/* Success Tip */}
      <div className="mt-4 p-4 rounded-xl bg-blue-500/10 border border-blue-500/30">
        <div className="flex gap-3">
          <span className="text-2xl">💡</span>
          <div>
            <h4 className="font-semibold mb-1 text-sm">Success Tip</h4>
            <p className="text-xs text-gray-300">
              Start with the "easy" habits first to build momentum. Small changes compound into significant savings over time.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default HabitRecommendations;
