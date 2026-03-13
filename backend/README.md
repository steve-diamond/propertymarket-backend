# PropertyMarket Mongo REST API

Node.js + Express + MongoDB REST API for:

- User authentication
- Property/item listings
- Payments
- Chat conversations/messages
- Admin management

## Setup

1. Copy environment file:

```bash
cp .env.example .env
```

1. Update `.env` values (especially `MONGODB_URI` and `JWT_SECRET`).

	For local clients, set `CORS_ORIGIN` to include comma-separated origins, for example:

```dotenv
CORS_ORIGIN=http://localhost:3000,http://localhost:5173,http://localhost:8081
```

1. Install dependencies from workspace root:

```bash
npm install
```

1. Start Mongo API:

```bash
npm run dev:server:mongo
```

## Docker Compose (Recommended)

Run MongoDB and API together:

```bash
cd backend
npm run docker:up
```

View logs:

```bash
npm run docker:logs
```

Seed sample data inside container:

```bash
npm run docker:seed
```

Stop services:

```bash
npm run docker:down
```

## API Documentation

- Swagger UI: `http://localhost:5000/api-docs`
- OpenAPI JSON: `http://localhost:5000/openapi.json`

## Seed Data

```bash
npm --workspace backend run seed
```

Fresh reset and seed:

```bash
npm --workspace backend run seed:fresh
```

Run smoke test (requires running API + Mongo):

```bash
npm --workspace backend run smoke
```

Smoke flow covers:

- register + request/verify email OTP
- create listing with rooms
- admin approve listing
- filtered listing query (`minPrice`, `maxPrice`, `rooms`)
- start conversation + send/list messages

## Base URL

- `http://localhost:5000/api/v1`

## Main Endpoints

### Auth

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/request-email-otp`
- `POST /auth/verify-email-otp`
- `GET /auth/me`

### Listings

- `GET /listings`
- Supports query filters: `category`, `purpose`, `listingType`, `status`, `q`, `minPrice`, `maxPrice`, `rooms`
- `GET /listings/mine`
- `GET /listings/:id`
- `POST /listings`
- `PATCH /listings/:id`
- `DELETE /listings/:id`

### Payments

- `GET /payments/mine`
- `POST /payments`
- `POST /payments/:id/complete`

### Chat

- `GET /chat/conversations`
- `POST /chat/conversations`
- `GET /chat/conversations/:conversationId/messages`
- `POST /chat/conversations/:conversationId/messages`

### Admin (role: admin)

- `GET /admin/dashboard`
- `GET /admin/users`
- `POST /admin/users/:userId/block`
- `POST /admin/users/:userId/unblock`
- `GET /admin/payments`
- `GET /admin/listings`
- `POST /admin/listings/:listingId/approve`
- `POST /admin/listings/:listingId/reject`
