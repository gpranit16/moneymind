import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, DollarSign, ShoppingBag, Hash, TrendingUp, Download, Share2 } from 'lucide-react';
import SummaryCard from '../components/SummaryCard';
import Charts from '../components/Charts';
import Insights from '../components/Insights';
import BudgetPlanner from '../components/BudgetPlanner';
import FinancialTips from '../components/FinancialTips';
import BehaviorAnalysis from '../components/BehaviorAnalysis';
import RiskScorecard from '../components/RiskScorecard';
import HabitRecommendations from '../components/HabitRecommendations';
import MLFlowchart from '../components/MLFlowchart';
import MoneyBackground from '../components/MoneyBackground';
import { calculateTotal, groupByCategory, groupByMerchant } from '../utils/parseMessages';
import { calculateInsights } from '../utils/calculateInsights';
import { analyzeSpendingPatterns, calculateBehaviorScore, generateBehaviorInsights, generateHabitRecommendations } from '../utils/behaviorAnalysis';
import { assessFinancialRisk, generateRiskScorecard, generateRiskAlerts } from '../utils/riskAssessment';

const Dashboard = ({ transactions }) => {
  const navigate = useNavigate();

  // If no transactions, redirect to analyse page
  if (!transactions || transactions.length === 0) {
    navigate('/analyse');
    return null;
  }

  // Calculate analytics
  const totalSpend = calculateTotal(transactions);
  const categoryData = groupByCategory(transactions);
  const merchantData = groupByMerchant(transactions);
  const insights = calculateInsights(transactions);

  const topCategory = categoryData[0];
  const weeklyProjection = Math.round(totalSpend / 7);
  
  // Calculate meaningful metrics
  const avgTransactionValue = Math.round(totalSpend / transactions.length);
  const monthlyProjection = totalSpend * 4; // Assuming weekly data
  const dailyAverage = Math.round(totalSpend / 7);
  
  // Calculate spending velocity (transactions per day)
  const transactionsPerDay = (transactions.length / 7).toFixed(1);

  // ML-Powered Behavior Analysis
  const spendingPatterns = analyzeSpendingPatterns(transactions);
  const behaviorScore = calculateBehaviorScore(spendingPatterns);
  const behaviorInsights = generateBehaviorInsights(spendingPatterns, behaviorScore);
  const habitRecommendations = generateHabitRecommendations(spendingPatterns, totalSpend);

  // Risk Assessment
  const riskData = assessFinancialRisk(totalSpend);
  const riskAssessment = riskData.assessment; // Extract assessment from riskData
  const riskScorecard = generateRiskScorecard(riskData, transactions, categoryData);
  const riskAlerts = generateRiskAlerts(riskData);

  return (
    <div className="min-h-screen relative overflow-hidden pb-12">
      {/* Money-themed animated background */}
      <MoneyBackground />
      
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 2 }}>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <button
              onClick={() => navigate('/analyse')}
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-4"
            >
              <ArrowLeft size={20} />
              <span>Back to Analyse</span>
            </button>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Spending Dashboard
            </h1>
            <p className="text-gray-300 mt-2">Your complete financial overview</p>
          </div>

          <div className="flex gap-3">
            <motion.button
              className="px-4 py-2 glass rounded-xl hover:bg-white/20 transition-all flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Share2 size={18} />
              <span className="hidden sm:inline">Share</span>
            </motion.button>
            <motion.button
              className="px-4 py-2 glass rounded-xl hover:bg-white/20 transition-all flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download size={18} />
              <span className="hidden sm:inline">Export</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Summary Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <SummaryCard
            title="Total Spend"
            value={`₹${totalSpend.toLocaleString()}`}
            subtitle={`≈ ₹${dailyAverage}/day average`}
            icon={DollarSign}
            delay={0.1}
            color="blue"
          />
          <SummaryCard
            title="Top Category"
            value={topCategory.category}
            subtitle={`${Math.round((topCategory.total/totalSpend)*100)}% of total (₹${Math.round(topCategory.total).toLocaleString()})`}
            icon={ShoppingBag}
            delay={0.2}
            color="purple"
          />
          <SummaryCard
            title="Transactions"
            value={transactions.length}
            subtitle={`${transactionsPerDay} per day • ${categoryData.length} categories`}
            icon={Hash}
            delay={0.3}
            color="pink"
          />
          <SummaryCard
            title="Monthly Projection"
            value={`₹${monthlyProjection.toLocaleString()}`}
            subtitle={`Avg per transaction: ₹${avgTransactionValue}`}
            icon={TrendingUp}
            delay={0.4}
            color="green"
          />
        </div>

        {/* ML/NLP Pipeline Flowchart */}
        <MLFlowchart />

        {/* Charts Section */}
        <div className="mb-8">
          <Charts categoryData={categoryData} merchantData={merchantData} />
        </div>

        {/* ML-Powered Analysis Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              NLP-Based SMS Intelligence
            </span>
          </h2>
          <div className="grid lg:grid-cols-2 gap-6">
            <BehaviorAnalysis patterns={spendingPatterns} behaviorScore={behaviorScore} />
            <RiskScorecard scorecard={riskScorecard} riskAssessment={riskAssessment} alerts={riskAlerts} />
          </div>
        </div>

        {/* Smart Goals & Planning Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Smart Goals & Planning
            </span>
          </h2>
          <div className="grid lg:grid-cols-2 gap-6">
            <HabitRecommendations recommendations={habitRecommendations} />
            <BudgetPlanner totalSpend={totalSpend} insights={insights} />
          </div>
        </div>

        {/* Insights and Budget Section */}
        <div className="grid lg:grid-cols-1 gap-6 mb-8">
          <Insights insights={insights} />
        </div>
        
        {/* Financial Health Score */}
        <motion.div
          className="mb-8 glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            🎯 Your Financial Health Score
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-green-500/10 to-green-500/5">
              <div className="text-4xl font-bold text-green-400 mb-2">
                {categoryData.length >= 5 ? 'A' : categoryData.length >= 3 ? 'B' : 'C'}
              </div>
              <p className="text-sm text-gray-300 mb-1">Diversification</p>
              <p className="text-xs text-gray-400">
                {categoryData.length >= 5 ? 'Well balanced across categories' : 'Spending concentrated in few areas'}
              </p>
            </div>
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-500/5">
              <div className="text-4xl font-bold text-blue-400 mb-2">
                {avgTransactionValue < 1000 ? 'A' : avgTransactionValue < 2000 ? 'B' : 'C'}
              </div>
              <p className="text-sm text-gray-300 mb-1">Spending Control</p>
              <p className="text-xs text-gray-400">
                {avgTransactionValue < 1000 ? 'Great! Small, frequent purchases' : 'Consider breaking down big expenses'}
              </p>
            </div>
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-500/5">
              <div className="text-4xl font-bold text-purple-400 mb-2">
                {(topCategory.total/totalSpend) < 0.4 ? 'A' : (topCategory.total/totalSpend) < 0.6 ? 'B' : 'C'}
              </div>
              <p className="text-sm text-gray-300 mb-1">Category Balance</p>
              <p className="text-xs text-gray-400">
                {(topCategory.total/totalSpend) < 0.4 ? 'No single category dominates' : 'Top category needs attention'}
              </p>
            </div>
          </div>
          <div className="mt-4 p-4 rounded-xl bg-blue-500/10 border border-blue-500/30">
            <p className="text-sm text-gray-300">
              💡 <strong>What this means:</strong> Your financial health score helps you understand spending patterns at a glance. 
              Aim for 'A' grades across all metrics for optimal financial wellness.
            </p>
          </div>
        </motion.div>

        {/* Transaction List */}
        <motion.div
          className="mt-8 glass rounded-2xl p-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="text-2xl font-semibold mb-4">Recent Transactions</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {transactions.slice(0, 20).map((txn, index) => (
              <motion.div
                key={txn.id}
                className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + index * 0.05 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-semibold">
                    {txn.merchant.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold">{txn.merchant}</p>
                    <p className="text-sm text-gray-400">{txn.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">₹{txn.amount.toLocaleString()}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        {/* Financial Tips Section */}
        <div className="mt-8">
          <FinancialTips />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
