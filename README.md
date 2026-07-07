# 🏦 Banking & Budget App

A comprehensive admin interface featuring a simulated banking system and a budget tracker. **This was our very first React project**, serving as a hands-on learning journey into modern frontend development, component-based architecture, state management, and integrating powerful UI libraries like Material-UI.

🔗 [Checkout the Live Demo Here!](https://banking-and-budget-app-xi.vercel.app/)


## ✨ Features

- **Secure Admin Login:** State-based authentication with a personalized welcome greeting in the sticky navigation header. Includes a "Live Demo" mode with pre-filled credentials for easy testing.
- **Banking Admin Dashboard:** 
  - **User Management:** View, add, and delete bank users using a Material-UI `DataGrid` (`BankUserTable`).
  - **Balance Tracking:** Select users via a custom dropdown (`BankDropdownTable`) to view real-time balances.
  - **Transaction Actions:** Execute Deposits, Withdrawals, and Money Transfers with validation (e.g., insufficient balance checks).
  - **Transaction History:** A live ledger (`BankTransactionTable`) logging all activities with timestamps.
- **Budget Tracker Module:**
  - **Dashboard Summary:** Interactive cards displaying Total Budget, Total Expenses, and Remaining Budget.
  - **Expense Management:** Add, edit, and delete expenses with categorization (Housing, Food, Transport, etc.).
  - **Data Visualization:** Real-time expense distribution by category rendered via a custom `PieChart` component (`BudgetGraph`).
- **Responsive Design System:** Advanced CSS Grid (`grid-template-areas`) and Flexbox layouts that adapt seamlessly from large desktops to mobile screens.


## 🚀 Live Demo

Check out the deployed version hosted on Vercel:
👉 [https://banking-and-budget-app-xi.vercel.app/](https://banking-and-budget-app-xi.vercel.app/)


## 🏦 How to Use

1. **Log In:** Enter the demo credentials (`demo_user` / `demo123`) on the login screen and click **Sign in**.
2. **Banking App:**
   - **Manage Users:** Add new users or delete existing ones in the User Table.
   - **Select User:** Choose a user from the dropdown to view their current balance.
   - **Transact:** Use the **Deposit**, **Withdraw**, or **Send** buttons to perform actions. 
   - **History:** View the live **Transaction History** table at the bottom of the dashboard.
3. **Budget App:**
   - Switch to the Budget App using the top navigation tabs.
   - **Set Budget:** Enter an amount in the "Total Budget" summary card and click **Set**.
   - **Manage Expenses:** Add, edit, or delete expenses by selecting a category.
   - **Analytics:** Watch the **Expense Distribution** pie chart update in real-time on the sticky right panel.
4. **Log Out:** Click the logout icon in the top right corner to return to the login screen.


## 🛠️ Tech Stack

- **React.js (ES6+):** Component-based architecture, Hooks (`useState`), and centralized state management.
- **Material-UI (MUI) & MUI X:** `DataGrid` for the banking user table, `Dialogs` for transaction forms, and `PieChart` for budget analytics.
- **Custom CSS3:** Advanced CSS Grid, Flexbox, CSS Variables, and Media Queries for a fully responsive UI.
- **Typography & Icons:** Google Fonts (Inter, Lexend) and FontAwesome.
- **Vercel:** For fast, seamless static site hosting and continuous deployment.


## 📄 License

This project was created as a learning exercise and is open-source. Feel free to fork, modify, and learn from the code!


## 👥 Developed By

- Emmanuel Toribio ([emmant-dev](https://github.com/emmant-dev))
- Paolo de Dios ([pgdedios](https://github.com/pgdedios))
