import { motion } from 'framer-motion';
import { Brain, TrendingUp, Clock, Calendar, Zap, Award } from 'lucide-react';

const BehaviorAnalysis = ({ patterns, behaviorScore }) => {
  if (!patterns) return null;

  const getScoreColor = (score) => {
    if (score >= 75) return 'text-green-400';
    if (score >= 50) return 'text-yellow-400';
    return 'text-orange-400';
  };

  const getScoreGrade = (score) => {
    if (score >= 90) return 'A+';
    if (score >= 80) return 'A';
    if (score >= 70) return 'B';
    if (score >= 60) return 'C';
    return 'D';
  };

  return (
    <motion.div
      className="glass rounded-2xl p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <div className="flex items-center gap-2 mb-6">
        <Brain className="text-purple-400" size={24} />
        <h3 className="text-2xl font-semibold">ML-Powered Behavior Analysis</h3>
      </div>

      {/* Behavior Score */}
      <div className="mb-6 p-6 rounded-xl bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30">
        <div className="text-center">
          <p className="text-sm text-gray-300 mb-2">Your Spending Behavior Score</p>
          <div className={`text-6xl font-bold ${getScoreColor(behaviorScore)} mb-2`}>
            {behaviorScore}
          </div>
          <div className="text-3xl font-bold text-white mb-2">
            {getScoreGrade(behaviorScore)}
          </div>
          <p className="text-xs text-gray-400">
            {behaviorScore >= 75 ? 'Excellent financial discipline!' : 
             behaviorScore >= 50 ? 'Room for improvement' : 
             'Needs attention - action required'}
          </p>
        </div>
      </div>

      {/* Pattern Insights Grid */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {/* Time Pattern */}
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="text-blue-400" size={18} />
            <h4 className="font-semibold text-sm">Time Patterns</h4>
          </div>
          <p className="text-2xl font-bold mb-1 capitalize">{patterns.timeOfDay.peakTime}</p>
          <p className="text-xs text-gray-400">{patterns.timeOfDay.insight}</p>
        </div>

        {/* Day Pattern */}
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="text-green-400" size={18} />
            <h4 className="font-semibold text-sm">Day Patterns</h4>
          </div>
          <p className="text-2xl font-bold mb-1">{patterns.dayOfWeek.peakDay}</p>
          <p className="text-xs text-gray-400">{patterns.dayOfWeek.insight}</p>
        </div>

        {/* Frequency */}
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="text-orange-400" size={18} />
            <h4 className="font-semibold text-sm">Frequency Analysis</h4>
          </div>
          <p className="text-2xl font-bold mb-1 capitalize">{patterns.frequency.frequencyType}</p>
          <p className="text-xs text-gray-400">{patterns.frequency.avgPerDay} transactions/day</p>
        </div>

        {/* Impulse Score */}
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="text-yellow-400" size={18} />
            <h4 className="font-semibold text-sm">Impulse Buying</h4>
          </div>
          <p className="text-2xl font-bold mb-1">{patterns.impulse.impulseScore}%</p>
          <p className="text-xs text-gray-400 capitalize">{patterns.impulse.behavior} impulse behavior</p>
        </div>
      </div>

      {/* Recurring Expenses */}
      {patterns.recurring.count > 0 && (
        <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/30 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold mb-1">Recurring Expenses Detected</h4>
              <p className="text-sm text-gray-400">
                {patterns.recurring.count} subscriptions • ₹{patterns.recurring.monthlyEstimate}/month
              </p>
            </div>
            <div className="text-3xl">🔄</div>
          </div>
        </div>
      )}

      {/* Spending Trend */}
      <div className={`p-4 rounded-xl border ${
        patterns.trends.direction === 'increasing' 
          ? 'bg-orange-500/10 border-orange-500/30' 
          : 'bg-green-500/10 border-green-500/30'
      }`}>
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-semibold mb-1 capitalize">Trend: {patterns.trends.direction}</h4>
            <p className="text-sm text-gray-400">{patterns.trends.prediction}</p>
          </div>
          <div className="text-2xl font-bold">
            {patterns.trends.direction === 'increasing' ? '📈' : '📊'}
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-6 pt-6 border-t border-white/10">
        <div className="flex items-center gap-2 mb-4">
          <Award className="text-yellow-400" size={18} />
          <h4 className="font-semibold">Key Behavioral Insights</h4>
        </div>
        <div className="space-y-2">
          <div className="text-sm text-gray-300">
            • Peak spending during <strong>{patterns.timeOfDay.peakTime}</strong> hours
          </div>
          <div className="text-sm text-gray-300">
            • <strong>{patterns.frequency.uniqueMerchants}</strong> unique merchants with <strong>{patterns.frequency.merchantLoyalty}</strong> loyalty rate
          </div>
          <div className="text-sm text-gray-300">
            • Spending trend: <strong className={patterns.trends.direction === 'increasing' ? 'text-orange-400' : 'text-green-400'}>
              {patterns.trends.direction}
            </strong> at {patterns.trends.rate}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BehaviorAnalysis;
