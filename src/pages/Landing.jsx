import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  TrendingUp, 
  Wallet, 
  PieChart, 
  ArrowRight,
  Brain,
  Shield,
  Zap
} from 'lucide-react';
import MoneyBackground from '../components/MoneyBackground';

const Landing = () => {
  const navigate = useNavigate();

  const floatingIcons = [
    { Icon: Wallet, delay: 0, position: 'top-20 left-20' },
    { Icon: TrendingUp, delay: 1, position: 'top-40 right-32' },
    { Icon: PieChart, delay: 2, position: 'bottom-40 left-32' },
    { Icon: Sparkles, delay: 1.5, position: 'bottom-20 right-20' },
  ];

  const features = [
    {
      icon: Brain,
      title: 'ML-Powered Behavior Analysis',
      description: 'Advanced pattern detection identifies spending habits, impulse buying & recurring expenses',
    },
    {
      icon: PieChart,
      title: 'NLP-Based Intelligence',
      description: 'Smart SMS parsing extracts & categorizes transactions with 95%+ accuracy',
    },
    {
      icon: Shield,
      title: 'Risk Scorecard & Alerts',
      description: '5-level risk assessment with automated alerts & personalized action plans',
    },
    {
      icon: Zap,
      title: 'Smart Goals + Planning',
      description: 'AI-driven habit recommendations with potential savings & timeline projections',
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Money-themed animated background */}
      <MoneyBackground />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 2 }}>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      </div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        {/* Hero Section */}
        <motion.div
          className="text-center max-w-5xl mx-auto mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Logo/Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            <Sparkles className="text-yellow-400" size={20} />
            <span className="text-sm font-semibold">Your Smart Finance Companion</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Money Mind
          </motion.h1>

          <motion.p
            className="text-2xl md:text-3xl text-gray-300 mb-4 font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            ML/NLP-Powered SMS Intelligence
          </motion.p>

          <motion.p
            className="text-3xl md:text-4xl font-semibold text-white mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            From Raw SMS to Smart Financial Decisions
          </motion.p>
          
          <motion.p
            className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            Advanced pattern detection • Risk assessment • Behavior scoring • Automated insights
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <motion.button
              onClick={() => navigate('/analyse')}
              className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold text-lg shadow-lg shadow-purple-500/50 flex items-center gap-2 hover:shadow-xl hover:shadow-purple-500/70 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </motion.button>

            <motion.button
              onClick={() => navigate('/analyse?demo=true')}
              className="px-8 py-4 glass rounded-xl font-semibold text-lg hover:bg-white/20 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Try Demo Data
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="glass rounded-2xl p-6 hover:bg-white/20 transition-all cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4">
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-300 text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="mt-20 glass rounded-3xl p-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5 }}
        >
          <div className="grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">100%</div>
              <div className="text-gray-300">Private & Secure</div>
              <div className="text-xs text-gray-400 mt-1">Zero data storage</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-400 mb-2">&lt;2s</div>
              <div className="text-gray-300">Analysis Time</div>
              <div className="text-xs text-gray-400 mt-1">Instant insights</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-pink-400 mb-2">15+</div>
              <div className="text-gray-300">Smart Insights</div>
              <div className="text-xs text-gray-400 mt-1">Personalized tips</div>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          className="mt-20 text-center text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <p className="mb-2">🔒 100% Client-Side Processing. ML/NLP runs in your browser. Zero data transmission.</p>
          <p className="text-xs text-gray-500">Enterprise-grade intelligence with consumer-grade privacy. No servers, no tracking, no compromise.</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Landing;
