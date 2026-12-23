# GetLabour.com

A responsive marketplace website connecting households, estates, and businesses across Nigeria with verified blue-collar professionals — electricians, plumbers, solar technicians, AC engineers, carpenters, painters, welders, tilers, generator techs, and cleaners.

## Features
- **Hero Search & Trade Browser**: Search by trade and city (Lagos, Abuja, Port Harcourt, Ibadan, Kano, Enugu, Benin City) or browse 10 skilled categories.
- **Verified Pros Directory**: Filter by trade, city, availability today, and sort by rating, call-out rate, or jobs completed.
- **Profile & Booking Flow**: View credentials, reviews, choose a service package (*Inspection*, *Standard Repair*, *Full-Day Hire*), and confirm bookings with a reference ID (`GL-2026-XXXX`).
- **Live Job Board & Quotes**: Post custom jobs and submit artisan quotes directly on the board.
- **Quick Cost Estimator**: Estimate typical Nigerian labour ranges in Naira (`₦`) by trade, scope, and city.
- **Join as a Pro & My Activity Drawer**: List a new trade profile live and track bookings, posted jobs, and sent quotes via `localStorage`.

## Tech Stack
- Semantic HTML5
- Vanilla CSS (responsive design system, zero frameworks)
- Vanilla JavaScript (zero runtime dependencies)

## Local Preview
Serve the directory with any static HTTP server:
```bash
python3 -m http.server 4173
```
Then open `http://localhost:4173` in your browser.
