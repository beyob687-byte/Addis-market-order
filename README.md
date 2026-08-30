# Addis Market Order Summary

## 📌 Project Overview
This project builds a small JavaScript module that calculates and prints an order summary for Addis Market.  
It demonstrates modern JavaScript features such as **map, filter, reduce, destructuring, and spread**.

The program:
- Totals each order’s items
- Adds VAT
- Filters orders above 500 ETB
- Prints a formatted summary
- Displays the grand total

---

## 📂 Files
- **pricing.js** → Contains helper functions:
  - `withVat(amount, vatRate)` → Adds VAT to a given amount
  - `format(amount)` → Formats numbers into ETB currency strings
- **orders.js** → Holds sample order data (array of orders with items)
- **summary.js** → Main script that imports helpers and processes orders
- **README.md** → Documentation and checklist

---

## ▶️ How to Run
1. Make sure you have **Node.js** installed.
2. In your `package.json`, set:
   ```json
   {
     "type": "module"
   }
