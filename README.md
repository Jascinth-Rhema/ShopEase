# : Full-Stack flipkart E-Commerce Platform

A full online store with a customer storefront and an admin panel, built with **React, Node.js/Express and MongoDB**. It includes JWT authentication, a cart, checkout, Razorpay payments (test mode), order tracking, reviews, coupons and an admin dashboard.

> Replace `MyStore` with your own store name.

## Features

### Customer side
- **Accounts:** register, login, logout, profile, saved addresses and order history (JWT auth, passwords hashed with bcrypt)
- **Catalogue:** category pages and product detail pages with images, price, description, stock status and variants (size, colour)
- **Search and filters:** keyword search, filter by category, price range and rating, sort by price, newest and popularity
- **Cart:** add, remove and update quantity, with the cart saved across sessions and a live total
- **Checkout:** address form, shipping options, order summary and confirmation page
- **Payments:** Razorpay (UPI and cards, test mode) and cash on delivery
- **Order tracking:** Placed, Packed, Shipped, Delivered and Cancelled statuses, confirmation emails, cancel and return requests
- **Extras:** wishlist, ratings and reviews, coupon codes, guest checkout

### Admin side
- Role-based admin login
- Dashboard with total sales, orders, users and low-stock items
- Product management: add, edit and delete products, images, prices and categories
- Inventory management with low-stock alerts
- Order management: view orders, update status, process refunds and print invoices
- Customer and coupon/offer management

## Tech stack

| Layer | Technology |
|-------|------------|
| Frontend | React (Vite), React Router, Axios |
| Backend | Node.js, Express |
| Database | MongoDB with Mongoose |
| Auth | JWT, bcrypt |
| Payments | Razorpay (test mode) |
| Email | Nodemailer |
| Security | helmet, cors, express-rate-limit, express-validator, express-mongo-sanitize |

## Folder structure

```
mystore/
├── client/                     # React frontend
│   ├── public/
│   └── src/
│       ├── components/         # Navbar, ProductCard, CartItem, Filters ...
│       ├── pages/              # Home, Product, Cart, Checkout, Orders, Admin ...
│       ├── context/            # AuthContext, CartContext
│       ├── api/                # Axios instance and API helpers
│       ├── App.jsx
│       └── main.jsx
├── server/                     # Express backend
│   ├── config/                 # db.js, razorpay.js
│   ├── models/                 # User, Product, Category, Order, Coupon, Review
│   ├── controllers/
│   ├── routes/                 # auth, products, cart, orders, payments, admin
│   ├── middleware/             # auth, role check, error handler, validation
│   ├── utils/                  # sendEmail, generateToken, invoice
│   ├── seed.js                 # Sample products and categories
│   └── server.js
├── .gitignore
└── README.md
```

## Database models

- **User:** name, email, password (hashed), role (`user` or `admin`), addresses[], wishlist[]
- **Category:** name, slug
- **Product:** name, slug, description, price, images[], category, variants (size, colour, stock), stock, rating, numReviews, createdAt
- **Review:** user, product, rating, comment
- **Order:** user (or guest details), items[], shippingAddress, paymentMethod, paymentStatus, paymentResult, status, couponCode, itemsPrice, shippingPrice, discount, totalPrice, return/cancel request
- **Coupon:** code, discountPercent, expiry, isActive, usageLimit

## Getting started

### Requirements
- Node.js 18 or later
- MongoDB (local install or a free MongoDB Atlas cluster)
- A Razorpay account (test mode keys)

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
```

### 2. Backend setup
```bash
cd server
npm install
```

Create `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/mystore
JWT_SECRET=replace_with_a_long_random_string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173

RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxx

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

Seed sample data and start the server:
```bash
npm run seed
npm run dev
```

The seed script creates sample categories and products, plus an admin account (check `seed.js` for the email and password, and change them before deploying).

### 3. Frontend setup
```bash
cd client
npm install
```

Create `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
```

```bash
npm run dev
```

Open http://localhost:5173.

## Testing the payment flow

1. Sign up at [razorpay.com](https://razorpay.com) and switch the dashboard to **Test Mode**.
2. Copy the test **Key ID** and **Key Secret** into `server/.env` and the Key ID into `client/.env`.
3. Add products to the cart, go to checkout and choose **Pay online**.
4. In the Razorpay popup, use Razorpay's published test card or test UPI details (see their "Test Cards" and "Test UPI" documentation). No real money is charged in test mode.
5. After payment, the order's `paymentStatus` becomes `Paid`. The server verifies the payment signature before it marks an order as paid.
6. To test **Cash on delivery**, choose that option at checkout. The order is placed with `paymentStatus: Pending`.

## API overview

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Create an account | Public |
| POST | `/api/auth/login` | Log in and receive a JWT | Public |
| GET | `/api/products` | List products (search, filter, sort, page) | Public |
| GET | `/api/products/:slug` | Product details | Public |
| POST | `/api/products/:id/reviews` | Add a review | User |
| GET/POST | `/api/cart` | Get or update the cart | User |
| POST | `/api/orders` | Place an order | User or guest |
| GET | `/api/orders/mine` | My order history | User |
| PUT | `/api/orders/:id/cancel` | Request cancellation | User |
| POST | `/api/payments/create-order` | Create a Razorpay order | User or guest |
| POST | `/api/payments/verify` | Verify the payment signature | User or guest |
| POST | `/api/coupons/apply` | Validate a coupon | User or guest |
| GET | `/api/admin/stats` | Dashboard numbers | Admin |
| CRUD | `/api/admin/products` | Manage products | Admin |
| PUT | `/api/admin/orders/:id` | Update order status or refund | Admin |
| CRUD | `/api/admin/coupons` | Manage coupons | Admin |
| GET | `/api/admin/users` | List customers | Admin |

## Security

- Passwords are hashed with bcrypt, and JWTs are checked on protected routes
- Admin routes use a role check
- Input validation with express-validator, and Mongo query sanitisation against NoSQL injection
- `helmet` for secure headers, rate limiting on login routes, and CORS limited to the client URL
- Secrets live in `.env`, which is never committed
- Payment signatures are verified on the server
- Use HTTPS in production

## Deployment

- **Frontend:** Vercel or Netlify (set `VITE_API_URL` to your live API)
- **Backend:** Render or Railway (add the environment variables from `.env`)
- **Database:** MongoDB Atlas
- Switch Razorpay to live keys only after your account is approved

