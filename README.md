# Home Service Web App

A home-services booking site built with **Next.js 14 (App Router)**, **Tailwind CSS + shadcn/ui**, **Hygraph** (GraphQL CMS) for the data and **NextAuth with Descope** for sign-in.

## Features

- Browse service categories and popular businesses (Hygraph content)
- Category pages with a sidebar, and a business detail page with suggested businesses
- Book a service: pick a date and a half-hour time slot (10:00 AM to 6:30 PM); slots already taken are disabled
- **My Bookings**: upcoming and completed bookings, with cancel for upcoming ones
- Sign in / sign up with Descope (OIDC via NextAuth)

## Getting started

Requires Node.js 18.17 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

### Environment variables

| Variable | What it is |
| --- | --- |
| `NEXT_PUBLIC_MASTER_URL_KEY` | Hygraph environment id: the part after `/content/` in your Content API URL |
| `DESCOPE_PROJECT_ID` | Descope project id |
| `DESCOPE_ACCESS_KEY` | Descope access key (Project Settings > Access Keys) |
| `NEXTAUTH_SECRET` | Any long random string, e.g. `openssl rand -base64 32` |
| `NEXTAUTH_URL` | The site URL, `http://localhost:3000` locally |

Without the Hygraph key the pages still load, with empty lists (a warning is logged to the browser console). Without the Descope keys, sign-in will not work.

### Hygraph schema

The app expects these models:

- **Category**: `name`, `icon` (asset), `bgcolour` (color)
- **BusinessList**: `name`, `about`, `address`, `contactPerson`, `email`, `image` (assets), `category` (relation to Category)
- **Booking**: `date` (string, stored as `dd-MMM-yyyy`), `time` (string), `userEmail`, `userName`, `bookingStatus` (enum with `booked`), `businessList` (relation)

The public Content API permissions must allow reading these models, and creating, publishing and deleting `Booking`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
