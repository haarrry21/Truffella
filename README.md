# Truffella

Truffella is a bakery and dessert ordering web application. Browse a dessert catalog, filter products, manage a shopping cart, and explore profile pages for personal information, orders, payments, security, and vouchers.

## Tech Stack

### Frontend

- JavaScript (ES modules), JSX, and CSS
- React 19 with React DOM
- Vite 8 for development and production builds
- React Router DOM 7 for client-side routing
- Swiper 14 for the home-page hero slider
- Oxlint for linting

### Backend

- Node.js with ES modules
- Express 5 REST API
- CORS and dotenv
- bcryptjs for password hashing
- jsonwebtoken for authentication tokens
- JSON file storage at `Backend/data/users.json` (no database is configured)

## Key Features

- Autoplaying hero slider on the home page.
- Discover catalog with flavor/category checkboxes, maximum-price slider, and customer-rating filters.
- Shopping cart with quantity controls, item removal, and locally persisted cart contents.
- Light and dark themes, with the selected theme saved in the browser.
- Profile pages for personal information, login and security, orders, payments, and vouchers.
- Backend signup, login, and authenticated profile endpoints.

## Screenshots / UI Preview

| About Us | Blog Story |
| --- | --- |
| <img src="./screenshots/about-us.png" alt="About Us page" width="420"> | <img src="./screenshots/blog-story.png" alt="Blog story page" width="420"> |
| *Our bakery and story* | *A featured dessert story* |

| Blog | Shopping Cart |
| --- | --- |
| <img src="./screenshots/blog.png" alt="Blog page" width="420"> | <img src="./screenshots/cart.png" alt="Shopping cart page" width="420"> |
| *Latest stories and recipes* | *Cart and order summary* |

| Contact | Orders (Dark Mode) |
| --- | --- |
| <img src="./screenshots/contact-form.png" alt="Contact form page" width="420"> | <img src="./screenshots/darkmode-myorders.png" alt="Orders page in dark mode" width="420"> |
| *Contact form and bakery details* | *Order tracking and history* |

| Payments (Dark Mode) | Vouchers (Dark Mode) |
| --- | --- |
| <img src="./screenshots/darkmode-mypayments.png" alt="Payments page in dark mode" width="420"> | <img src="./screenshots/darkmode-myvouchers.png" alt="Vouchers page in dark mode" width="420"> |
| *Payment options and history* | *Rewards and special offers* |

| Personal Info (Dark Mode) | Discover Filters |
| --- | --- |
| <img src="./screenshots/darkmode-personalinfo.png" alt="Personal information page in dark mode" width="420"> | <img src="./screenshots/discover-filter.png" alt="Dessert discovery filters" width="420"> |
| *Personal profile settings* | *Filter desserts by category, price, and rating* |

| Discover Menu | Home Hero |
| --- | --- |
| <img src="./screenshots/discover-menu.png" alt="Dessert discovery menu" width="420"> | <img src="./screenshots/home-hero.png" alt="Home page hero section" width="420"> |
| *Dessert catalog and product cards* | *Welcome hero and featured menu* |

| Home Page | Product Details |
| --- | --- |
| <img src="./screenshots/home.png" alt="Truffella home page" width="420"> | <img src="./screenshots/product-summary.png" alt="Product details page" width="420"> |
| *Truffella storefront* | *Product overview, ingredients, and reviews* |

## Project Structure

```text
truffella-web/
├── Backend/
│   ├── controllers/       # Authentication handlers
│   ├── data/              # JSON user records
│   ├── middleware/        # Authentication middleware
│   ├── routes/            # API routes
│   ├── .env.example       # Backend environment template
│   ├── package.json
│   └── server.js
└── Frontend/
    ├── public/
    ├── src/
    │   ├── Components/
    │   ├── Pages/
    │   └── assets/
    ├── package.json
    └── vite.config.js
```

## Getting Started

### 1. Clone the repository

```powershell
git clone https://github.com/haarrry21/truffella-web.git
Set-Location .\truffella-web
```

### 2. Configure and run the backend

In the first terminal, from the repository root:

```powershell
Set-Location .\Backend
Copy-Item .env.example .env
npm install
```

Edit `Backend/.env` and set values for the backend:

```dotenv
PORT=5000
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
```

Replace the `JWT_SECRET` placeholder with a unique, random secret. Keep `.env` private; it is excluded from Git. Then start the API:

```powershell
npm run dev
```

The backend listens at `http://localhost:5000`. Check `http://localhost:5000/api/health` for its health response.

### 3. Install and run the frontend

Open a second terminal at the repository root:

```powershell
Set-Location .\Frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Available Scripts

| Folder | Command | Purpose |
| --- | --- | --- |
| `Frontend` | `npm run dev` | Start the Vite development server |
| `Frontend` | `npm run build` | Create a production build in `dist/` |
| `Frontend` | `npm run preview` | Preview the production build locally |
| `Frontend` | `npm run lint` | Run Oxlint |
| `Backend` | `npm run dev` | Start the API with Node.js watch mode |
| `Backend` | `npm start` | Start the API normally |

## Backend Environment Variables

| Variable | Example | Purpose |
| --- | --- | --- |
| `PORT` | `5000` | Port used by the Express API |
| `JWT_SECRET` | `replace-with-a-long-random-secret` | Secret used to sign authentication tokens; replace the placeholder |
| `JWT_EXPIRES_IN` | `7d` | Token lifetime |
| `FRONTEND_URL` | `http://localhost:5173` | Allowed frontend origin for CORS |

The authentication API provides `GET /api/health`, `POST /api/auth/signup`, `POST /api/auth/login`, and `GET /api/auth/me` (requires a bearer token). User records are stored in a local JSON file; use a production database and suitable secret management before deploying.
