# OctaneLink

A full-featured React (Vite + React Router) demo project for a petrol
buy/sell platform, built for CSE2200.

## Pages

| Path                 | Page               | Notes                              |
|-----------------------|---------------------|-------------------------------------|
| `/`                   | Home                | Landing page                        |
| `/buy`                | Buy Fuel            | Browse & filter listings, add to cart |
| `/sell`               | Sell Fuel           | Form to list fuel for sale          |
| `/cart`               | Cart                | Review items before checkout        |
| `/checkout`           | Checkout            | Delivery details + payment method   |
| `/order-confirmation` | Order Confirmation  | Shown after placing an order        |
| `/orders`             | My Orders           | Order history                       |
| `/dashboard`          | Seller Dashboard    | Manage listings & incoming orders   |
| `/login`              | Login               | Demo auth (no real backend)         |
| `/signup`             | Signup              | Choose buyer/seller role            |
| `/profile`            | Profile             | Logged-in user info + logout        |
| `/about`               | About              | How it works                        |
| `/contact`             | Contact            | Contact form                        |

## How to run

1. Install [Node.js](https://nodejs.org) (v18+).
2. Install dependencies:
   ```
   npm install
   ```
3. Start the dev server:
   ```
   npm run dev
   ```
4. Open the URL shown in the terminal (usually `http://localhost:5173`).

## How it's structured

- `src/context/CartContext.jsx` — shares cart items + order history across pages.
- `src/context/AuthContext.jsx` — demo login/signup state, persisted to `localStorage`.
- `src/App.jsx` — defines all routes.
- `src/components/Navbar.jsx` — nav bar with active-link highlighting, cart badge, and login/profile link.
- `src/pages/` — one file per page.

**Note:** Login/Signup here are frontend-only demos (no real backend/database).
They're meant to show the UI flow and page structure — good enough for a
frontend checkpoint, but you'd need a backend (Node/Express + a database)
to make auth and orders actually persist for real users.
