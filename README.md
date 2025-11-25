# Money Mind - Smart Spending Companion 💰

A beautiful, frontend-only React web application that helps users understand their spending by analyzing SMS/UPI transaction messages.

![Money Mind](https://img.shields.io/badge/React-18.3-blue)
![Vite](https://img.shields.io/badge/Vite-5.3-purple)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-cyan)

## ✨ Features

- 🎨 **Premium UI Design** - Glassmorphism cards, gradient backgrounds, smooth animations
- 📊 **Visual Analytics** - Interactive pie charts and bar charts powered by Recharts
- 🧠 **Smart Insights** - AI-powered spending analysis and recommendations
- 💰 **Budget Planner** - Set budgets and track progress
- 🔒 **100% Private** - All data processed locally in your browser
- ⚡ **Lightning Fast** - Instant analysis with no backend required
- 📱 **Responsive** - Works perfectly on mobile and desktop

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd BANK
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - Navigate to `http://localhost:5173`
   - Enjoy the app! 🎉

## 📁 Project Structure

```
BANK/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── SummaryCard.jsx  # Dashboard summary cards
│   │   ├── Charts.jsx       # Pie and bar charts
│   │   ├── Insights.jsx     # Smart recommendations
│   │   └── BudgetPlanner.jsx # Budget tracking
│   ├── pages/               # Main page components
│   │   ├── Landing.jsx      # Hero landing page
│   │   ├── Analyse.jsx      # Transaction input page
│   │   └── Dashboard.jsx    # Analytics dashboard
│   ├── utils/               # Utility functions
│   │   ├── parseMessages.js # SMS parser
│   │   ├── categorize.js    # Category mapping
│   │   ├── calculateInsights.js # Insights engine
│   │   └── sampleData.js    # Demo data
│   ├── App.jsx              # Main app with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎯 How to Use

### 1. Landing Page
- Beautiful hero section with animated elements
- Click **"Get Started"** to analyze your own data
- Click **"Try Demo Data"** to see a live example

### 2. Analyse Page
- Paste your SMS/UPI transaction messages
- Each message should be on a new line
- Supported formats:
  ```
  Cred: Rs. 450 paid to Zomato
  GPay: Rs 1200 sent to Swiggy
  ICICI: INR 5000 spent at AMAZON
  PhonePe: ₹80 paid to BMTC
  ```
- Click **"Analyse Spending"** to generate insights

### 3. Dashboard Page
- **Summary Cards**: Total spend, top category, transaction count
- **Charts**: Visual breakdown by category and merchant
- **Insights**: Smart recommendations based on spending patterns
- **Budget Planner**: Set monthly budget and track progress

## 🎨 UI Features

- **Glassmorphism** - Modern glass-effect cards
- **Gradient Backgrounds** - Beautiful radial gradients
- **Framer Motion** - Smooth page transitions and animations
- **Responsive Design** - Mobile-first approach
- **Dark Theme** - Easy on the eyes
- **Premium Icons** - Lucide React icons

## 📊 Supported Categories

The app automatically categorizes transactions into:

- 🍽️ **Food** - Zomato, Swiggy, restaurants
- 🛒 **Shopping** - Amazon, Flipkart, Myntra
- 🚗 **Transport** - Ola, Uber, Metro
- 🎬 **Entertainment** - Netflix, Spotify, BookMyShow
- 🏪 **Groceries** - BigBasket, Blinkit, Zepto
- 🔌 **Utilities** - Airtel, Electricity, Gas
- 📦 **Others** - Uncategorized transactions

## 🧠 Smart Features

### Insights Engine
- Detects high spending in categories
- Provides personalized recommendations
- Predicts monthly and yearly expenses
- Suggests budget allocations

### Budget Planner
- Set custom monthly budgets
- Visual progress tracking
- Category-wise budget suggestions
- Overspending alerts

## 🛠️ Technologies Used

- **React 18.3** - UI library
- **Vite 5.3** - Build tool
- **Tailwind CSS 3.4** - Styling
- **Framer Motion 11.3** - Animations
- **Recharts 2.12** - Charts
- **Lucide React** - Icons
- **React Router 6.26** - Routing

## 🎯 Key Components

### parseMessages.js
Extracts structured data from SMS text:
```javascript
{
  amount: 450,
  merchant: "Zomato",
  category: "Food",
  date: "2024-11-20"
}
```

### categorize.js
Maps merchants to categories using pattern matching

### calculateInsights.js
Generates smart recommendations based on:
- Spending percentages
- Category patterns
- Budget thresholds

## 🔒 Privacy

- **No Backend** - Everything runs in your browser
- **No Storage** - Data is not saved anywhere
- **No Tracking** - Complete privacy guaranteed
- **No APIs** - Fully offline capable

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🚀 Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

## 👨‍💻 Development

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Customization

### Change Theme Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#your-color',
  }
}
```

### Add New Categories
Edit `src/utils/categorize.js`:
```javascript
export const CATEGORY_MAP = {
  newmerchant: "NewCategory",
  // ...
};
```

## 🤝 Contributing

This is a prototype project. Feel free to fork and enhance!

## 📄 License

MIT License - Feel free to use for personal or commercial projects.

## 🎉 Credits

Built with ❤️ using React, Vite, and Tailwind CSS

---

**Money Mind** - Understand your money, one SMS at a time! 💰✨
