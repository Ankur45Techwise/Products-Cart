# Products Cart (Dermatouch)

A full-stack e-commerce demo app for browsing skincare products, managing a cart, and placing orders. It consists of an Express.js REST API and an Expo (React Native) mobile app.

## Project Structure

```
Products-Cart/
├── backend/       # Express.js REST API (JWT auth, JSON file storage)
└── mobile-app/    # Expo / React Native client
```

## Backend

**Stack:** Node.js, Express 5, JWT (`jsonwebtoken`), `bcryptjs`, JSON file storage (no database — data persisted to `backend/data/*.json`).

### Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```
PORT=3000
JWT_SECRET=your-secret-key
```

### Run

```bash
npm run dev    # nodemon, auto-restart
npm start      # plain node
```

The server starts on `http://localhost:3000` (or `PORT` from `.env`).

### API Endpoints

All routes are prefixed with `/api`.

| Method | Endpoint        | Auth | Description                                  |
| ------ | --------------- | ---- | --------------------------------------------- |
| POST   | `/register`     | No   | Create a new user account                     |
| POST   | `/login`        | No   | Authenticate and receive a JWT                |
| GET    | `/products`     | No   | List products (supports `search`, `category` query params) |
| POST   | `/orders`       | Yes  | Place an order for the authenticated user     |
| GET    | `/orders`       | Yes  | List the authenticated user's orders          |

Protected routes require an `Authorization: Bearer <token>` header.

## Mobile App

**Stack:** Expo 54, React 19, React Native 0.81, React Navigation (bottom tabs + native stack), Axios, AsyncStorage.

### Setup

```bash
cd mobile-app
npm install
```

Create a `.env` file pointing at your running backend:

```
EXPO_PUBLIC_API_URL=http://<your-local-ip>:3000
```

### Run

```bash
npm start        # Expo dev server
npm run android
npm run ios
npm run web
```

### Features

- Email/password registration and login (JWT stored via AsyncStorage)
- Product catalog with search and category filtering
- Cart management with live item count badge
- Order placement and order history

### App Structure

```
mobile-app/src/
├── context/       # AuthContext, CartContext
├── navigation/     # AppNavigator (auth stack + main tabs)
├── screens/        # AuthScreen, ProductsScreen, CartScreen, OrdersScreen
└── services/       # api.js (Axios instance with auth interceptor)
```

## Notes

- Backend data (`users.json`, `products.json`, `orders.json`) is stored as flat JSON files under `backend/data/` — intended for local development/demo purposes, not production use.
- The mobile app must be able to reach the backend's host/IP from the device or emulator; update `EXPO_PUBLIC_API_URL` in `mobile-app/.env` accordingly.
