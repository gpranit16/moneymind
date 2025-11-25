import { motion } from 'framer-motion';

const SummaryCard = ({ title, value, subtitle, icon: Icon, delay = 0, color = 'blue' }) => {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    purple: 'from-purple-500 to-purple-600',
    pink: 'from-pink-500 to-pink-600',
    green: 'from-green-500 to-green-600',
    orange: 'from-orange-500 to-orange-600',
  };

  return (
    <motion.div
      className="glass rounded-2xl p-6 hover:bg-white/15 transition-all cursor-pointer group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -5, scale: 1.02 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center group-hover:scale-110 transition-transform`}>
          <Icon size={24} className="text-white" />
        </div>
      </div>

      <h3 className="text-gray-300 text-sm font-medium mb-2">{title}</h3>
      <div className="text-3xl font-bold mb-1">{value}</div>
      {subtitle && (
        <p className="text-gray-400 text-sm">{subtitle}</p>
      )}
    </motion.div>
  );
};

export default SummaryCard;
