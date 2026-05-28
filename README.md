# Internet Package E-Commerce Prototype

Prototype web e-commerce pembelian paket data internet menggunakan React JS, MUI, dan json-server.

## Tech Stack

- React 19 + TypeScript + Vite
- MUI (Material UI) - UI component library
- react-router-dom - routing
- Axios - HTTP client
- json-server - mock REST API backend

## Cara Menjalankan

### 1. Install dependencies

```bash
pnpm install
```

### 2. Jalankan frontend + backend bersamaan

```bash
pnpm dev:all
```

Atau jalankan terpisah:

```bash
# Terminal 1 - Backend (json-server port 3000)
pnpm server

# Terminal 2 - Frontend (Vite port 5173)
pnpm dev
```

### 3. Buka browser

```
http://localhost:5173
```

### 4. Login

```
Email: admin@demo.com
Password: admin123
```

## Features

- **Login** - Autentikasi sederhana via json-server
- **Customer Management** - CRUD (Create, Read, Update, Delete) customer
- **Transaction** - Pembelian paket data per customer, history transaksi

## Project Structure

```
src/
├── components/        # Reusable components
│   └── Layout.tsx     # Dashboard layout (sidebar + appbar)
├── hooks/             # Custom hooks
│   └── useAuth.ts     # Auth state management
├── pages/             # Route-level pages
│   ├── Login.tsx      # Login page
│   ├── Customers.tsx  # Customer CRUD
│   └── Transactions.tsx # Purchase & history
├── services/          # API service layer
│   ├── api.ts         # Axios instance
│   ├── authService.ts
│   ├── customerService.ts
│   ├── packageService.ts
│   └── transactionService.ts
├── types/             # TypeScript interfaces
│   └── index.ts
├── App.tsx            # Router & app shell
└── main.tsx           # Entry point
```

## API Endpoints (json-server)

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /users?email=&password= | Login |
| GET | /customers | List customers |
| POST | /customers | Add customer |
| PUT | /customers/:id | Update customer |
| DELETE | /customers/:id | Delete customer |
| GET | /packages | List data packages |
| GET | /transactions | List transactions |
| POST | /transactions | Create transaction |
| DELETE | /transactions/:id | Delete transaction |

## Scripts

```bash
pnpm dev        # Start frontend dev server
pnpm server     # Start json-server
pnpm dev:all    # Start both concurrently
pnpm build      # Production build
pnpm lint       # ESLint check
pnpm type-check # TypeScript check
```
