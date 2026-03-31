# 📦 IOMS — Smart Inventory & Order Management System

A production-ready, dark-themed inventory and order management system built with React 18.

![IOMS](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-4-purple) ![Tailwind](https://img.shields.io/badge/Tailwind-3-cyan)

## ✨ Features

- **Dashboard** — Real-time stats with animated counters, revenue charts (Recharts), stock overview
- **Products** — Full CRUD with search, category/status filters, pagination
- **Categories** — Add/delete with product count tracking
- **Orders** — Create orders with multi-item support, stock validation, status workflow (Pending → Confirmed → Shipped → Delivered), cancel with stock restore
- **Restock Queue** — Auto-populated from low-stock products, sorted by priority (High/Medium/Low)
- **Activity Log** — Timeline view of all system actions
- **Auth** — Login, Signup, Forgot Password, OTP Verification, Password Reset
- **Dark Theme** — Premium dark UI with custom color palette
- **Responsive** — Mobile-friendly with collapsible sidebar
- **Persistence** — All data saved to localStorage

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🔑 Demo Credentials

| Role    | Email             | Password |
|---------|-------------------|----------|
| Admin   | admin@demo.com    | demo123  |
| Manager | manager@demo.com  | demo123  |

Or click **"Demo Login"** on the login page.

## 🛠️ Tech Stack

- **React 18** + Vite
- **React Router DOM** v6
- **Tailwind CSS** v3 (dark mode)
- **shadcn/ui** components (manually created)
- **Radix UI** primitives
- **Lucide React** icons
- **Recharts** charts
- **localStorage** persistence
- **Google Fonts**: Syne + DM Sans

## 📂 Project Structure

```
src/
├── main.jsx, App.jsx, index.css
├── lib/utils.js
├── store/useStore.js
├── data/seedData.js
├── hooks/ (useAuth, useToast)
├── components/
│   ├── ui/ (shadcn components)
│   ├── layout/ (Sidebar, Header, AppLayout)
│   ├── shared/ (StatCard, DataTable, SearchFilter, StatusBadge, Pagination, ConfirmDialog, EmptyState)
│   └── modals/ (ProductModal, CategoryModal, OrderModal, RestockModal)
└── pages/ (auth, dashboard, products, categories, orders, restock, activity)
```

## 📜 License

MIT
# Smart-Inventory-
