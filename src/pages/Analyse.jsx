import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Sparkles, Upload, ArrowLeft, Loader2 } from 'lucide-react';
import { parseMessages } from '../utils/parseMessages';
import { SAMPLE_MESSAGES } from '../utils/sampleData';
import MoneyBackground from '../components/MoneyBackground';

const Analyse = ({ onAnalyse }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [text, setText] = useState('');
  const [isAnalysing, setIsAnalysing] = useState(false);

  useEffect(() => {
    // Check if demo mode is enabled
    if (searchParams.get('demo') === 'true') {
      setText(SAMPLE_MESSAGES);
    }
  }, [searchParams]);

  const handleAnalyse = () => {
    if (!text.trim()) {
      alert('Please paste some transaction messages first!');
      return;
    }

    setIsAnalysing(true);
    
    // Simulate processing time for better UX
    setTimeout(() => {
      const transactions = parseMessages(text);
      
      if (transactions.length === 0) {
        alert('No transactions found. Please check your input format.');
        setIsAnalysing(false);
        return;
      }

      onAnalyse(transactions);
      navigate('/dashboard');
    }, 1000);
  };

  const handleLoadSample = () => {
    setText(SAMPLE_MESSAGES);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Money-themed animated background */}
      <MoneyBackground />
      
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 2 }}>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* Back button */}
        <motion.button
          onClick={() => navigate('/')}
          className="mb-8 flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -5 }}
        >
          <ArrowLeft size={20} />
          <span>Back to Home</span>
        </motion.button>

        {/* Main card */}
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
            >
              <Upload className="text-blue-400" size={20} />
              <span className="text-sm font-semibold">Paste Your Transactions</span>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Analyse Your Spending
            </motion.h1>

            <motion.p
              className="text-gray-300 text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Simply copy transaction messages from your SMS app and paste below
            </motion.p>
            
            <motion.p
              className="text-sm text-gray-400 mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              ✓ Works with any bank or UPI app  •  ✓ No personal data required  •  ✓ Instant analysis
            </motion.p>
          </div>

          {/* Input card */}
          <motion.div
            className="glass rounded-3xl p-8 shadow-2xl"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-200 mb-3">
                Transaction Messages
              </label>
              <motion.textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={`Paste your transaction messages here, for example:

Cred: Rs. 450 paid to Zomato
GPay: Rs. 1200 sent to Swiggy
ICICI: INR 5000 spent at AMAZON
PhonePe: Rs. 80 paid to BMTC

Each transaction should be on a new line.`}
                className="w-full h-64 bg-black/30 border border-white/20 rounded-2xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                whileFocus={{ scale: 1.01 }}
              />
            </div>

            {/* Stats */}
            {text && (
              <motion.div
                className="mb-6 p-4 rounded-xl bg-blue-500/10 border border-blue-500/30"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
              >
                <p className="text-sm text-gray-300">
                  📊 <span className="font-semibold">{text.split('\n').filter(l => l.trim()).length}</span> messages detected
                </p>
              </motion.div>
            )}

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                onClick={handleAnalyse}
                disabled={isAnalysing}
                className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold text-lg shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-500/70 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={!isAnalysing ? { scale: 1.02 } : {}}
                whileTap={!isAnalysing ? { scale: 0.98 } : {}}
              >
                {isAnalysing ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Analysing...
                  </>
                ) : (
                  <>
                    <Sparkles size={20} />
                    Analyse Spending
                  </>
                )}
              </motion.button>

              <motion.button
                onClick={handleLoadSample}
                className="px-6 py-4 glass-dark rounded-xl font-semibold hover:bg-white/10 transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Load Sample Data
              </motion.button>
            </div>
          </motion.div>

          {/* Info cards */}
          <motion.div
            className="mt-8 grid md:grid-cols-3 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <div className="glass rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🔒</div>
              <p className="text-sm font-semibold text-gray-200 mb-1">100% Private</p>
              <p className="text-xs text-gray-400">Processed locally, never uploaded</p>
            </div>
            <div className="glass rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">⚡</div>
              <p className="text-sm font-semibold text-gray-200 mb-1">Instant Analysis</p>
              <p className="text-xs text-gray-400">Results in under 2 seconds</p>
            </div>
            <div className="glass rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">�</div>
              <p className="text-sm font-semibold text-gray-200 mb-1">Actionable Insights</p>
              <p className="text-xs text-gray-400">Real savings recommendations</p>
            </div>
          </motion.div>

          {/* Example format */}
          <motion.div
            className="mt-8 glass rounded-xl p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <h3 className="font-semibold mb-3 text-gray-200">✓ Supported Format Examples:</h3>
            <div className="space-y-2 text-sm text-gray-400 font-mono mb-4">
              <div className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span>Cred: Rs. 450 paid to Zomato</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span>GPay: Rs 1200 sent to Swiggy</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span>ICICI: INR 5000 spent at AMAZON</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span>PhonePe: ₹80 paid to BMTC</span>
              </div>
            </div>
            <div className="pt-4 border-t border-white/10">
              <p className="text-xs text-gray-400">
                💡 <strong>Pro Tip:</strong> Works with HDFC, ICICI, SBI, Axis, and all major banks. 
                Supports GPay, PhonePe, Paytm, and other UPI apps.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Analyse;
