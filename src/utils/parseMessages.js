import { categorize } from './categorize';

/**
 * Parse SMS/UPI transaction messages and extract structured data
 * @param {string} text - Raw text containing transaction messages
 * @returns {Array} - Array of transaction objects
 */
export const parseMessages = (text) => {
  if (!text || text.trim() === '') {
    return [];
  }

  const lines = text.split('\n').filter(line => line.trim() !== '');
  const transactions = [];

  lines.forEach((line, index) => {
    // Extract amount with various patterns
    // Matches: Rs. 450, Rs 450, INR 450, ₹450, 450
    const amountPatterns = [
      /(?:Rs\.?\s*|INR\s*|₹\s*)(\d+(?:,\d+)*(?:\.\d+)?)/i,
      /(\d+(?:,\d+)*(?:\.\d+)?)\s*(?:Rs|INR|rupees)/i,
    ];

    let amount = 0;
    for (const pattern of amountPatterns) {
      const amountMatch = line.match(pattern);
      if (amountMatch) {
        // Remove commas and parse
        amount = parseFloat(amountMatch[1].replace(/,/g, ''));
        break;
      }
    }

    if (amount === 0) return; // Skip if no amount found

    // Extract merchant name
    // Look for keywords like "paid to", "sent to", "spent at", or after certain words
    const merchantPatterns = [
      /(?:paid to|sent to|transferred to|paid at)\s+([A-Za-z0-9\s]+?)(?:\s|$)/i,
      /(?:spent at|debited for|purchase at)\s+([A-Za-z0-9\s]+?)(?:\s|$)/i,
      /(?:to|at)\s+([A-Z][A-Za-z0-9]+)/,
    ];

    let merchant = 'Unknown';
    for (const pattern of merchantPatterns) {
      const merchantMatch = line.match(pattern);
      if (merchantMatch) {
        merchant = merchantMatch[1].trim();
        break;
      }
    }

    // If still unknown, try to extract any capitalized word that might be a merchant
    if (merchant === 'Unknown') {
      const capitalizedWords = line.match(/[A-Z][a-z]+(?:[A-Z][a-z]+)*/g);
      if (capitalizedWords && capitalizedWords.length > 0) {
        // Skip common words
        const skipWords = ['Cred', 'GPay', 'PhonePe', 'Paytm', 'ICICI', 'HDFC', 'SBI', 'Bank', 'Card'];
        merchant = capitalizedWords.find(word => !skipWords.includes(word)) || capitalizedWords[0];
      }
    }

    // Categorize the transaction
    const category = categorize(merchant);

    transactions.push({
      id: `txn-${Date.now()}-${index}`,
      amount: amount,
      merchant: merchant,
      category: category,
      rawMessage: line,
      date: new Date().toISOString(),
    });
  });

  return transactions;
};

/**
 * Calculate total spend from transactions
 */
export const calculateTotal = (transactions) => {
  return transactions.reduce((sum, txn) => sum + txn.amount, 0);
};

/**
 * Group transactions by category with totals
 */
export const groupByCategory = (transactions) => {
  const grouped = {};
  
  transactions.forEach(txn => {
    if (!grouped[txn.category]) {
      grouped[txn.category] = {
        category: txn.category,
        total: 0,
        count: 0,
        transactions: [],
      };
    }
    grouped[txn.category].total += txn.amount;
    grouped[txn.category].count += 1;
    grouped[txn.category].transactions.push(txn);
  });

  return Object.values(grouped).sort((a, b) => b.total - a.total);
};

/**
 * Group transactions by merchant with totals
 */
export const groupByMerchant = (transactions) => {
  const grouped = {};
  
  transactions.forEach(txn => {
    if (!grouped[txn.merchant]) {
      grouped[txn.merchant] = {
        merchant: txn.merchant,
        total: 0,
        count: 0,
        category: txn.category,
      };
    }
    grouped[txn.merchant].total += txn.amount;
    grouped[txn.merchant].count += 1;
  });

  return Object.values(grouped)
    .sort((a, b) => b.total - a.total)
    .slice(0, 10); // Top 10 merchants
};
