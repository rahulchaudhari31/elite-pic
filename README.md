# ElitePic Website

Full-stack website for ElitePic, an IAA-regulated UK immigration consultancy in Birmingham. The project contains a React + Vite front end and an Express API with MongoDB support.

## What is included

- Marketing pages for personal immigration, business immigration and sponsor licence services
- Responsive layouts, scroll reveal animations and accessible navigation
- Consultation modal wired to every "book/consult/contact" call to action
- Contact form, newsletter signup and consultation requests saved to MongoDB
- Blog API with six seeded articles and a bundled fallback
- Toast notifications, SEO metadata, Open Graph tags and structured data
- Rate limiting, validation, security headers and central error handling
- Graceful JSON-file fallback when MongoDB or SMTP is not configured

## Tech stack

| Area | Technology |
| --- | --- |
| Front end | React 18, Vite 5, React Router 6, Lucide React, React Helmet Async |
| Back end | Node.js, Express 4, Mongoose 8, Express Validator, Helmet, Nodemailer |
| Database | MongoDB (optional in development) |
| Tooling | npm workspaces, concurrently |

## Requirements

- Node.js 18 or newer
- npm 9 or newer
- MongoDB local instance or MongoDB Atlas connection string (optional)

## Getting started

```bash
npm install
```

Copy the environment template:

```bash
copy .env.example .env
```

On macOS or Linux use `cp .env.example .env`. You can also place the file at `server/.env`; the server loads the root file first and then `server/.env`.

Start both the client and API in development:

```bash
npm run dev
```

- Client: http://localhost:5173
- API: http://localhost:5000
- Health check: http://localhost:5000/api/health

The Vite development server proxies `/api` requests to port 5000.

## Environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `NODE_ENV` | `development` | Runtime mode |
| `PORT` | `5000` | API port |
| `CLIENT_ORIGIN` | `http://localhost:5173,http://localhost:4173` | Comma-separated allowed origins |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/elitepic` | MongoDB connection string |
| `SMTP_HOST` | empty | SMTP server host. Leave empty to skip email |
| `SMTP_PORT` | `587` | SMTP port |
| `SMTP_SECURE` | `false` | Use TLS on connect |
| `SMTP_USER` | empty | SMTP username |
| `SMTP_PASS` | empty | SMTP password |
| `MAIL_FROM` | `ElitePic <no-reply@elitepic.co.uk>` | Sender address |
| `CONTACT_TO_EMAIL` | `immigration@elitepic.co.uk` | Notification recipient |
| `RATE_LIMIT_WINDOW_MS` | `900000` | General API rate-limit window |
| `RATE_LIMIT_MAX` | `300` | General API requests per window |
| `FORM_RATE_LIMIT_MAX` | `12` | Form submissions per window |

The client supports an optional `VITE_API_URL` value in `client/.env` when the API is hosted on a different origin. Leave it empty for same-origin deployments.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Run client and server together |
| `npm run dev:client` | Run Vite only |
| `npm run dev:server` | Run Express with Node watch mode |
| `npm run build` | Build the production client into `client/dist` |
| `npm start` | Start Express and serve `client/dist` |
| `npm run preview` | Preview the Vite production build |

## Production build

```bash
npm run build
npm start
```

Express serves the built SPA from `client/dist` and falls back to `index.html` for client-side routes. If `client/dist` is missing, the API root returns a JSON endpoint list.

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Service, database and mail status |
| `GET` | `/api/blogs` | Published articles, optional `?category=Employers` |
| `GET` | `/api/blogs/:slug` | Single article with full content |
| `POST` | `/api/contact` | Contact enquiry |
| `POST` | `/api/consultation` | Consultation request |
| `POST` | `/api/newsletter` | Newsletter signup |

### Contact payload

```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "07123 456789",
  "service": "British Citizenship",
  "message": "I would like to check when I can apply.",
  "heardFrom": "Google search"
}
```

### Consultation payload

```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "07123 456789",
  "visaType": "British Citizenship",
  "preferredDate": "2026-12-15",
  "message": "Please call after 2pm."
}
```

### Newsletter payload

```json
{
  "email": "jane@example.com"
}
```

Validation failures return HTTP `422` with a `message` and an `errors` array containing `field` and `message` values. Form endpoints are rate limited.

## Data and email behaviour

- With MongoDB available, contact enquiries, consultations, subscribers and blog posts are stored in MongoDB.
- If MongoDB is unavailable, the API logs a warning and writes to JSON files in `server/data`. Those files are created automatically and are excluded from git.
- Blog articles are seeded into MongoDB and `server/data/blogs.json` on every start.
- If SMTP is not configured, emails are skipped with a log message. The visitor still receives a successful API response and reference number.
- Contact and consultation submissions send an internal notification and a visitor acknowledgement when SMTP is configured.

## Project structure

```text
elite pic website/
├── client/
│   ├── public/images/            # Service and blog imagery
│   ├── src/
│   │   ├── assets/               # Logos, illustrations and icons
│   │   ├── components/
│   │   │   ├── consultation/     # Consultation modal
│   │   │   ├── layout/           # Navbar, footer, page hero, floating actions
│   │   │   ├── seo/              # Route-aware metadata
│   │   │   └── ui/               # Buttons, cards, accordions and sections
│   │   ├── context/              # Toast and consultation providers
│   │   ├── data/                 # Page content, services and SEO map
│   │   ├── hooks/                # Scroll reveal hook
│   │   ├── lib/                  # API client
│   │   ├── pages/                # All site routes
│   │   └── styles/               # Theme, layout, components and polish
│   └── vite.config.js
├── server/
│   ├── config/                   # Environment and database connection
│   ├── controllers/              # Contact, consultation, blog, newsletter, health
│   ├── data/                     # Seed data, services and JSON fallback
│   ├── middleware/               # Validation, rate limiting and errors
│   ├── models/                   # Mongoose models
│   ├── routes/                   # API routes
│   ├── utils/                    # Mailer, storage and async wrapper
│   └── server.js
├── .env.example
├── package.json
└── README.md
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About ElitePic |
| `/immigration/british-citizenship` | British Citizenship |
| `/immigration/ilr` | Indefinite Leave to Remain |
| `/immigration/innovator-founder` | Innovator Founder |
| `/immigration/partner-family` | Partner and Family |
| `/immigration/visit-visa` | Visit Visa |
| `/sponsor-licence/certificate-of-sponsorship` | Certificate of Sponsorship |
| `/sponsor-licence/compliance-and-consultancy` | Compliance and Consultancy |
| `/sponsor-licence/compliance-review` | Sponsor Compliance Review |
| `/sponsor-licence/training` | Sponsor Training |
| `/blog` | Blog and newsletter |
| `/faq` | FAQs |
| `/contact` | Contact and consultation form |
| `*` | 404 page |

## Deployment notes

1. Run `npm install` and `npm run build`.
2. Set the environment variables on your host.
3. Start the server with `npm start`.
4. Point the host health check at `/api/health`.
5. Use a managed MongoDB connection string in production.
6. Configure SMTP to enable email notifications.
7. Set `CLIENT_ORIGIN` to the production domain if the client and API are on different origins.

## Troubleshooting

- **MongoDB unavailable**: the API still works and stores form data in `server/data`. Check `MONGODB_URI` to restore database storage.
- **Emails skipped**: set `SMTP_HOST`, `SMTP_USER` and `SMTP_PASS`, then restart the server.
- **API 404 on refresh**: build the client with `npm run build` before `npm start`; Express then serves the SPA fallback.
- **Rate limited**: wait for the rate-limit window or raise `RATE_LIMIT_MAX` and `FORM_RATE_LIMIT_MAX` in development.
#   e l i t e - p i c  
 