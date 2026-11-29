# LIBAS

A full-stack Eastern-wear e-commerce store built to production standards: product catalog, database-backed cart, checkout, orders, payments (Stripe test mode + cash on delivery), and a complete admin portal.

**Live store:** https://libas-store.netlify.app

![Node.js 20+](https://img.shields.io/badge/node.js-20%2B-339933) ![PostgreSQL 16](https://img.shields.io/badge/PostgreSQL-16-4169E1) ![Tests](https://img.shields.io/badge/tests-50%20passing-brightgreen) ![License](https://img.shields.io/badge/license-MIT-blue)

![LIBAS storefront](docs/screenshots/home.jpg)

## Features

- Product catalog with 5 categories (Men, Women, Kids, Unstitched, Accessories), filtering, sorting and pagination
- Database-backed cart with quantity rules and server-side pricing validation
- Checkout quote endpoint: item count, subtotal, shipping (free over Rs 5,000) and total for an address
- Orders created in a single transaction with stock checks; the cart clears on order
- Payments via Stripe (test mode, PKR PaymentIntent + webhook) or cash on delivery
- JWT authentication with customer and admin roles
- Admin portal: product CRUD with image upload, category management, order status workflow, dashboard stats
- 50 passing tests covering pricing, cart rules, product queries, order creation and the Stripe webhook

## Screenshots

| Storefront | Catalog |
| --- | --- |
| ![Storefront](docs/screenshots/home.jpg) | ![Catalog](docs/screenshots/shop.jpg) |

## Tech Stack

| Layer | Tools |
| --- | --- |
| Backend | Node.js 20+, Express, PostgreSQL, JWT authentication |
| Frontend | React 18, Vite, Tailwind CSS |
| Payments | Stripe (test mode), cash on delivery |
| Testing | Node.js built-in test runner |
| Deployment | Netlify (serverless API + CDN), Neon PostgreSQL; Docker Compose for local development |

## Getting Started

### Docker (recommended)

Docker Compose brings up PostgreSQL 16 and the API server; migrations and the
seed run automatically when the API container boots. No database setup needed.

```bash
docker compose up --build
```

- `db` — PostgreSQL 16 (user/pass/db: `libas`), data kept in the `libas_pgdata` volume
- `api` — the server on http://localhost:5000 (schema migrated, catalog seeded on start)
- client — run it on the host: `cd client && npm install && npm run dev`
  (its Vite proxy already points `/api` at localhost:5000)

Stripe test keys are optional: set `STRIPE_SECRET_KEY` and
`STRIPE_WEBHOOK_SECRET` in `docker-compose.yml` for the Stripe flow;
cash on delivery works without them.

### Manual setup

Backend (Node.js 20+ and a PostgreSQL database):

```bash
cd server
cp .env.example .env   # fill in your own values
npm install
npm run migrate
npm run seed           # optional: 5 categories + 20 demo products
npm run dev
```

The server listens on `PORT` (default 5000) and serves the product images from `public/`.

Frontend:

```bash
cd client
npm install
npm run dev
```

## API

**Auth** (JWT bearer token; customers and admins share the same routes, admin routes check the role):

- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`

**Catalog** (public):

- `GET /api/products` with `page`, `per_page`, `category`, `brand`, `min_price`, `max_price`, `sort` and pagination metadata
- `GET /api/products/:slug`, `GET /api/categories`

**Cart and checkout** (requires auth):

- `GET /api/cart`, `POST /api/cart/items`, `PATCH /api/cart/items/:id`, `DELETE /api/cart/items/:id`
- `POST /api/checkout/quote` returns item count and subtotal, shipping and total for an address

**Orders and payments** (requires auth):

- `POST /api/orders` creates the order from the cart in one transaction (stock is checked and decremented, cart cleared); body takes the address fields and `payment_method: cod | stripe`
- `GET /api/orders`, `GET /api/orders/:id`
- `POST /api/payments/stripe/intent` creates a PKR PaymentIntent for an order (Stripe test mode only)
- `POST /api/payments/stripe/webhook` marks the payment and the order paid on `payment_intent.succeeded`

**Admin** (requires the admin role):

- Product CRUD with image upload (`POST /api/admin/products/:id/image`), category management
- `GET /api/admin/orders`, `GET /api/admin/orders/:id`, `PATCH /api/admin/orders/:id/status` (`pending | paid | shipped | delivered | cancelled`)

## Project Structure

```
├── client/                  # React 18 + Vite + Tailwind frontend
│   └── src/
│       ├── components/      # Layout, Header, Footer, ProductCard
│       ├── context/         # auth and cart state
│       ├── lib/
│       └── pages/
├── server/                  # Express REST API
│   ├── src/
│   │   ├── routes/          # auth, products, categories, cart, checkout, orders, payments, admin
│   │   ├── middleware/      # auth and validation
│   │   ├── lib/             # order and pricing services
│   │   └── server.js
│   ├── db/                  # schema, migrations and seed
│   └── test/                # unit tests (node --test)
├── public/                  # product images
├── netlify.toml             # serverless API deployment
├── Dockerfile
└── docker-compose.yml       # local dev stack (PostgreSQL + API)
```

## Testing

```bash
cd server
npm test   # 50 tests
```

The suite covers order validation and pricing, cart quantity rules, product
query parsing, and the Stripe webhook route: valid and invalid signatures, the
pending-to-paid transition, and failed payments, all with the database and
Stripe calls stubbed so it runs anywhere Node runs.

## Deployment

The production build runs on Netlify: the API is wrapped with `serverless-http`
through `netlify.toml`, with PostgreSQL hosted on Neon. The frontend bundle and
product images are served from the Netlify CDN.

## Roadmap

- Live Stripe payments (currently test mode only)
- Order confirmation and status emails
- Product reviews and ratings
- CI pipeline to run the test suite on every push

## License

Released under the [MIT License](LICENSE).
