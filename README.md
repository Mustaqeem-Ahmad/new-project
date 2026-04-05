# Finance Tracker

A simple finance dashboard to track daily income and expenses.

I built this project to practice frontend development and understand how real-world dashboards work — especially handling user input, filtering data, and managing state.

---

## Features

- Add income and expense transactions
- Filter transactions by type (income / expense)
- Search by category or description
- Sort by date and amount
- Basic insights and summary cards
- Dark mode support (saved in localStorage)

---

## Tech Stack

- React (Vite)
- JavaScript (no TypeScript for simplicity)
- Tailwind CSS
- LocalStorage (for persistence)

---

## How it works

- Transactions are stored in localStorage so data stays after refresh
- Filtering and sorting are handled on the client side
- Simple state management using React hooks (useState, useEffect)

---

## What I learned

- Handling form inputs and validation
- Managing and updating lists in React
- Working with localStorage
- Breaking UI into reusable components
- Improving UX with small details (like search, filters, etc.)

---

## Limitations

- No backend (data is not shared across devices)
- Basic validation only
- Not optimized for very large datasets

---

## Future Improvements

- Add backend (Node.js / Firebase)
- Authentication (user login)
- Better charts and analytics
- Export data (CSV / PDF)
- Mobile UI improvements

---

## Getting Started

```bash
npm install
npm run dev