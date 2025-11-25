import { motion } from 'framer-motion';
import { MessageSquare, Brain, BarChart3, Shield, Target, FileText, ArrowRight } from 'lucide-react';

const MLFlowchart = () => {
  const steps = [
    {
      id: 1,
      icon: MessageSquare,
      title: 'Ingest Raw SMS Data',
      description: 'Bank transaction messages parsed & structured',
      color: 'blue',
      bgColor: 'from-blue-500/20 to-blue-600/10'
    },
    {
      id: 2,
      icon: Brain,
      title: 'NLP-Based SMS Intelligence',
      description: 'Extract & categorize transactions using pattern matching',
      color: 'purple',
      bgColor: 'from-purple-500/20 to-purple-600/10'
    },
    {
      id: 3,
      icon: BarChart3,
      title: 'ML-Powered Behaviour Analysis',
      description: 'Identify spending patterns, habits & impulse buying',
      color: 'pink',
      bgColor: 'from-pink-500/20 to-pink-600/10'
    },
    {
      id: 4,
      icon: Shield,
      title: 'Financial Risk Assessment',
      description: '5-level risk scoring with automated alerts',
      color: 'orange',
      bgColor: 'from-orange-500/20 to-orange-600/10'
    },
    {
      id: 5,
      icon: Target,
      title: 'Smart Goals + Planning',
      description: 'Budget creation, savings targets & habit recommendations',
      color: 'green',
      bgColor: 'from-green-500/20 to-green-600/10'
    },
    {
      id: 6,
      icon: FileText,
      title: 'Automated Risk Scorecard',
      description: 'Comprehensive scorecard with grades & timeline',
      color: 'cyan',
      bgColor: 'from-cyan-500/20 to-cyan-600/10'
    }
  ];

  return (
    <motion.div
      className="glass rounded-2xl p-6 mb-8"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="mb-6">
        <h3 className="text-2xl font-semibold mb-2">📊 How Our ML/NLP Pipeline Works</h3>
        <p className="text-sm text-gray-400">From raw SMS to actionable insights in 6 intelligent steps</p>
      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.id}
              className="relative"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-2 z-10 transform -translate-y-1/2">
                  <ArrowRight className="text-gray-500" size={20} />
                </div>
              )}

              {/* Step Card */}
              <div className={`relative p-4 rounded-xl bg-gradient-to-br ${step.bgColor} border border-white/10 h-full`}>
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br from-${step.color}-500 to-${step.color}-600 flex items-center justify-center mb-3 mx-auto`}>
                  <Icon className="text-white" size={24} />
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-400 mb-1">Step {step.id}</div>
                  <h4 className="font-semibold text-sm mb-2 leading-tight">{step.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{step.description}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Status Indicator */}
      <div className="mt-6 p-4 rounded-xl bg-green-500/10 border border-green-500/30">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
          <div>
            <p className="text-sm font-semibold text-green-300">Pipeline Status: Active ✓</p>
            <p className="text-xs text-gray-400">All analysis engines are running and processing your data in real-time</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MLFlowchart;
