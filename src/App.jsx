import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Landing from './pages/Landing';
import Analyse from './pages/Analyse';
import Dashboard from './pages/Dashboard';

function App() {
  const [transactions, setTransactions] = useState([]);

  const handleAnalyse = (parsedTransactions) => {
    setTransactions(parsedTransactions);
  };

  return (
    <Router>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/analyse" element={<Analyse onAnalyse={handleAnalyse} />} />
          <Route path="/dashboard" element={<Dashboard transactions={transactions} />} />
        </Routes>
      </AnimatePresence>
    </Router>
  );
}

export default App;
