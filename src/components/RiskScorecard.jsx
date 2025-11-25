import { motion } from 'framer-motion';
import { Shield, AlertTriangle, TrendingDown, PiggyBank, CreditCard, AlertCircle } from 'lucide-react';

const RiskScorecard = ({ scorecard, riskAssessment, alerts }) => {
  if (!scorecard) return null;

  const getRiskColor = (level) => {
    const colors = {
      CRITICAL: 'text-red-500',
      HIGH: 'text-orange-500',
      MODERATE: 'text-yellow-500',
      LOW: 'text-blue-500',
      MINIMAL: 'text-green-500'
    };
    return colors[level] || 'text-gray-500';
  };

  const getRiskBg = (level) => {
    const colors = {
      CRITICAL: 'bg-red-500/20 border-red-500/50',
      HIGH: 'bg-orange-500/20 border-orange-500/50',
      MODERATE: 'bg-yellow-500/20 border-yellow-500/50',
      LOW: 'bg-blue-500/20 border-blue-500/50',
      MINIMAL: 'bg-green-500/20 border-green-500/50'
    };
    return colors[level] || 'bg-gray-500/20 border-gray-500/50';
  };

  const getGradeColor = (grade) => {
    if (grade.startsWith('A')) return 'text-green-400';
    if (grade.startsWith('B')) return 'text-blue-400';
    if (grade.startsWith('C')) return 'text-yellow-400';
    if (grade.startsWith('D')) return 'text-orange-400';
    return 'text-red-400';
  };

  const categories = [
    { key: 'spendingControl', label: 'Spending Control', icon: TrendingDown, color: 'blue' },
    { key: 'savingsRate', label: 'Savings Rate', icon: PiggyBank, color: 'green' },
    { key: 'categoryBalance', label: 'Category Balance', icon: Shield, color: 'purple' },
    { key: 'emergencyReadiness', label: 'Emergency Readiness', icon: AlertCircle, color: 'orange' },
    { key: 'debtRisk', label: 'Debt Risk', icon: CreditCard, color: 'pink' }
  ];

  return (
    <motion.div
      className="glass rounded-2xl p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
    >
      <div className="flex items-center gap-2 mb-6">
        <Shield className="text-blue-400" size={24} />
        <h3 className="text-2xl font-semibold">Automated Risk Scorecard</h3>
      </div>

      {/* Alerts */}
      {alerts && alerts.length > 0 && (
        <div className="mb-6 space-y-2">
          {alerts.map((alert, idx) => (
            <motion.div
              key={idx}
              className={`p-4 rounded-xl border ${
                alert.severity === 'critical' 
                  ? 'bg-red-500/20 border-red-500/50' 
                  : 'bg-orange-500/20 border-orange-500/50'
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className={alert.severity === 'critical' ? 'text-red-400' : 'text-orange-400'} size={20} />
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">{alert.title}</h4>
                  <p className="text-sm text-gray-300 mb-2">{alert.message}</p>
                  <p className="text-xs text-gray-400">💡 {alert.action}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Overall Risk Score */}
      <div className={`mb-6 p-6 rounded-xl border ${getRiskBg(scorecard.overall.status)}`}>
        <div className="text-center">
          <p className="text-sm text-gray-300 mb-2">Overall Risk Level</p>
          <div className={`text-5xl font-bold ${getRiskColor(scorecard.overall.status)} mb-2`}>
            {scorecard.overall.status}
          </div>
          <div className="flex items-center justify-center gap-4 mb-3">
            <div>
              <div className={`text-3xl font-bold ${getGradeColor(scorecard.overall.grade)}`}>
                {scorecard.overall.grade}
              </div>
              <div className="text-xs text-gray-400">Grade</div>
            </div>
            <div className="h-12 w-px bg-white/20"></div>
            <div>
              <div className="text-3xl font-bold text-white">
                {scorecard.overall.score}
              </div>
              <div className="text-xs text-gray-400">Score</div>
            </div>
          </div>
          {riskAssessment && (
            <p className="text-sm text-gray-300">{riskAssessment.message}</p>
          )}
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="space-y-4 mb-6">
        <h4 className="font-semibold text-lg mb-4">Detailed Assessment</h4>
        {categories.map((cat, idx) => {
          const data = scorecard.categories[cat.key];
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.key}
              className="p-4 rounded-xl bg-white/5 border border-white/10"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + idx * 0.1 }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Icon className={`text-${cat.color}-400`} size={18} />
                  <span className="font-semibold">{cat.label}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xl font-bold ${getGradeColor(data.grade)}`}>
                    {data.grade}
                  </span>
                  <span className="text-sm text-gray-400">{data.score}/100</span>
                </div>
              </div>
              <div className="w-full bg-gray-700/50 rounded-full h-2 mb-2">
                <motion.div
                  className={`h-2 rounded-full bg-gradient-to-r from-${cat.color}-500 to-${cat.color}-400`}
                  initial={{ width: 0 }}
                  animate={{ width: `${data.score}%` }}
                  transition={{ duration: 1, delay: 0.8 + idx * 0.1 }}
                ></motion.div>
              </div>
              <p className="text-xs text-gray-400 capitalize">{data.status}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Timeline Projections */}
      {scorecard.timeline && (
        <div className="grid md:grid-cols-2 gap-4 p-4 rounded-xl bg-purple-500/10 border border-purple-500/30">
          <div>
            <div className="text-xs text-gray-400 mb-1">Emergency Fund Target</div>
            <div className="text-xl font-bold">
              {scorecard.timeline.emergencyFundTarget === 'N/A' 
                ? 'Build savings first' 
                : `${scorecard.timeline.emergencyFundTarget} months`}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-400 mb-1">Debt-Free Timeline</div>
            <div className="text-xl font-bold">
              {scorecard.timeline.debtFreeTarget === 'N/A' 
                ? 'No debt detected' 
                : scorecard.timeline.debtFreeTarget}
            </div>
          </div>
        </div>
      )}

      {/* Action Items */}
      {riskAssessment && riskAssessment.actions && (
        <div className="mt-6 pt-6 border-t border-white/10">
          <h4 className="font-semibold mb-3">Recommended Actions</h4>
          <div className="space-y-2">
            {riskAssessment.actions.map((action, idx) => (
              <div key={idx} className="flex items-start gap-2 text-sm text-gray-300">
                <span className="text-blue-400 mt-0.5">✓</span>
                <span>{action}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default RiskScorecard;
