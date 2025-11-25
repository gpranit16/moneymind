# 🚀 Quick Start Guide - Money Mind

## Instant Setup (3 Steps)

### 1. Open Terminal in VS Code
Press `` Ctrl + ` `` (backtick) or go to View → Terminal

### 2. Navigate to Project
```bash
cd C:\BANK
```

### 3. Start Development Server
```bash
npm run dev
```

**That's it!** 🎉 Open http://localhost:5173 in your browser.

---

## 🎯 What to Test

### Test Flow 1: Demo Mode
1. Open http://localhost:5173
2. Click **"Try Demo Data"**
3. Click **"Analyse Spending"**
4. Explore the dashboard!

### Test Flow 2: Custom Data
1. Click **"Get Started"**
2. Paste these sample messages:
   ```
   GPay: Rs. 500 paid to Zomato
   PhonePe: Rs 1500 sent to Amazon
   ICICI: INR 200 spent at Uber
   Paytm: Rs. 99 paid to Netflix
   ```
3. Click **"Analyse Spending"**
4. See your personalized insights!

---

## 📁 Project Files

### Pages (src/pages/)
- `Landing.jsx` - Beautiful hero page with animations
- `Analyse.jsx` - SMS input page with glassmorphism
- `Dashboard.jsx` - Complete analytics dashboard

### Components (src/components/)
- `SummaryCard.jsx` - Animated summary cards
- `Charts.jsx` - Pie & bar charts
- `Insights.jsx` - Smart recommendations
- `BudgetPlanner.jsx` - Budget tracking

### Utils (src/utils/)
- `parseMessages.js` - SMS parser engine
- `categorize.js` - Merchant → Category mapping
- `calculateInsights.js` - Insights generator
- `sampleData.js` - Demo transaction data

---

## 🎨 Key Features to Notice

### 🎭 Animations
- Floating icons on landing page
- Staggered card entrances
- Smooth chart animations
- Button hover effects
- Page transitions

### 🎨 UI Elements
- Glassmorphism cards everywhere
- Gradient backgrounds
- Soft shadows
- Premium color palette
- Responsive design

### 🧠 Smart Features
- Automatic categorization
- Spending insights
- Budget tracking
- Monthly predictions
- Financial recommendations

---

## 🛠️ Common Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install new package
npm install package-name
```

---

## 🎯 Supported SMS Formats

The parser understands:
```
✓ Cred: Rs. 450 paid to Zomato
✓ GPay: Rs 1200 sent to Swiggy
✓ ICICI: INR 5000 spent at AMAZON
✓ PhonePe: ₹80 paid to BMTC
✓ Paytm: 299 rupees to Netflix
```

---

## 📊 Categories

Transactions are auto-categorized into:
- 🍽️ Food (Zomato, Swiggy, etc.)
- 🛒 Shopping (Amazon, Flipkart, etc.)
- 🚗 Transport (Ola, Uber, etc.)
- 🎬 Entertainment (Netflix, Spotify, etc.)
- 🏪 Groceries (BigBasket, Blinkit, etc.)
- 🔌 Utilities (Airtel, Electricity, etc.)
- 📦 Others (Unknown merchants)

---

## 🎉 Features Checklist

✅ Beautiful landing page
✅ SMS input with demo mode
✅ Interactive dashboard
✅ Pie & bar charts
✅ Smart insights
✅ Budget planner
✅ Spending predictions
✅ Category breakdown
✅ Merchant analysis
✅ Transaction history
✅ Progress tracking
✅ Financial goals
✅ Responsive design
✅ Smooth animations
✅ No backend needed
✅ 100% privacy

---

## 🔧 Troubleshooting

### Port already in use?
```bash
# Kill process on port 5173
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### Dependencies issue?
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Build errors?
```bash
# Clear cache and rebuild
npm run build -- --force
```

---

## 📱 Browser Access

**Local:** http://localhost:5173
**Network:** Run `npm run dev -- --host` to expose

---

## 💡 Tips

1. **Try Demo First** - Click "Try Demo Data" to see all features
2. **Use Real SMS** - Copy actual transaction messages from your phone
3. **Set Budget** - Input your monthly budget to see progress
4. **Explore Charts** - Hover over charts for details
5. **Check Insights** - Read personalized recommendations

---

## 🎨 Customization Ideas

### Change Colors
Edit `tailwind.config.js` → extend → colors

### Add Categories
Edit `src/utils/categorize.js` → CATEGORY_MAP

### Modify Insights
Edit `src/utils/calculateInsights.js` → threshold values

### Update UI
All components use Tailwind classes - easy to modify!

---

## 📞 Need Help?

1. Check `README.md` - Comprehensive guide
2. Check `PROJECT_DOCUMENTATION.md` - Technical details
3. Inspect browser console - Error messages
4. Check VS Code terminal - Build errors

---

**Money Mind is ready to use! 🎉**

**Current Status:** ✅ Running at http://localhost:5173

**Have fun analyzing your spending! 💰**
