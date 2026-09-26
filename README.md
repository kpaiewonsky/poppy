# Poppy

Poppy is a storefront alert app designed to keep users focused on the sales they actually care about instead of getting buried in endless retailer emails.

## Current MVP status

This repo now includes:

- landing page and signup/login screens
- dashboard overview
- store selection experience
- sale alert feed
- real API routes for stores, sales, and generated notifications
- local mock data so the app works without a backend service

## Tech stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS

## Features in the MVP

- Users can choose which stores they follow
- The app loads sales for those stores
- Notifications are generated from the selected store list
- Alerts are shown in a focused, readable dashboard
- Data is fetched from API routes instead of being hardcoded in the UI

## Local development

1. Install dependencies:
   npm install
2. Run the app:
   npm run dev
3. Open the app:
   http://localhost:3000

## API routes

- /api/stores
- /api/sales
- /api/notifications

You can test them directly in the browser or via curl.

## Product roadmap

The next steps to turn this into a real production app are:

1. Add Supabase Auth for real user accounts
2. Save which stores each user follows in a database
3. Add a real sales source or scraping pipeline
4. Trigger email notifications with Resend
5. Add push notifications and store categories
6. Deploy to Vercel

## Environment variables for the real app

The app is ready to accept the following env vars when you plug in real services:

- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY
- RESEND_API_KEY
- SMTP_HOST
- SMTP_PORT
- SMTP_USER
- SMTP_PASSWORD

See .env.example for the placeholder values.
