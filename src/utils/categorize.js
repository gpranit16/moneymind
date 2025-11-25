// Category mapping for merchants
export const CATEGORY_MAP = {
  zomato: "Food",
  swiggy: "Food",
  foodpanda: "Food",
  ubereats: "Food",
  dominos: "Food",
  mcdonald: "Food",
  kfc: "Food",
  subway: "Food",
  blinkit: "Groceries",
  bigbasket: "Groceries",
  dunzo: "Groceries",
  zepto: "Groceries",
  amazon: "Shopping",
  flipkart: "Shopping",
  myntra: "Shopping",
  ajio: "Shopping",
  meesho: "Shopping",
  snapdeal: "Shopping",
  ola: "Transport",
  uber: "Transport",
  rapido: "Transport",
  bmtc: "Transport",
  metro: "Transport",
  irctc: "Transport",
  netflix: "Entertainment",
  hotstar: "Entertainment",
  prime: "Entertainment",
  spotify: "Entertainment",
  youtube: "Entertainment",
  bookmyshow: "Entertainment",
  paytm: "Utilities",
  airtel: "Utilities",
  jio: "Utilities",
  electricity: "Utilities",
  gas: "Utilities",
};

// Categorize a merchant
export const categorize = (merchant) => {
  if (!merchant) return "Others";
  
  const merchantLower = merchant.toLowerCase();
  
  // Check if merchant matches any key in category map
  for (const [key, category] of Object.entries(CATEGORY_MAP)) {
    if (merchantLower.includes(key)) {
      return category;
    }
  }
  
  return "Others";
};
