# A-World — Adventure World Expeditions (Angular 22)

A modern, responsive Indian outdoor adventure and expedition booking web application built with **Angular 22**.

**Live Demo:** [https://leelaprasadpaila.github.io/Adventure_World_Website-Angular/](https://leelaprasadpaila.github.io/Adventure_World_Website-Angular/)

## Screenshots

### Home & Split Hero
![A-World India Home Page](screenshots/home.png)

### Expeditions Explorer (INR Pricing & Filters)
![A-World India Expeditions Page](screenshots/services.png)

### Booking & Callback Inquiry
![A-World India Contact Page](screenshots/contact.png)

## Features

- **Dynamic Header & Hero** (`HeaderComponent`): Sticky glassmorphic navbar with active route highlighting, responsive mobile drawer, full-bleed hero banner on Home, and contextual page headers on inner routes.
- **Home Showcase** (`HomeComponent`): Featured expeditions, company overview, interactive video highlight modal, auto-advancing testimonial carousel with manual controls, and safety/sustainability pillars.
- **Interactive Expedition Explorer** (`ServicesComponent`): Filter trips by category (`All`, `Rafting`, `Hiking`, `Camping`) or search keyword, inspect full itineraries in a modal, estimate group costs, and pre-fill booking requests.
- **About & Crew** (`AboutComponent`): Mission overview, core expedition values, lead guide profiles, and company milestones timeline.
- **Field Journal & Video** (`BlogComponent`): Featured expedition film modal, category-filtered trail stories, and an in-page article reader modal.
- **Reactive Booking & Contact Form** (`ContactusComponent`): Validated reactive form with query-parameter pre-filling from the Services page and an instant booking confirmation summary.
- **Newsletter Footer** (`FooterComponent`): Validated newsletter subscription form, quick navigation links, and direct contact details.

## Project Structure

```text
src/
├── app/
│   ├── header/       # Sticky navbar, mobile drawer, dynamic hero/page banner
│   ├── home/         # Landing page, video modal, testimonial carousel
│   ├── about/        # Mission, values, guides, and milestones
│   ├── services/     # Filterable expeditions, itinerary modal, cost estimator
│   ├── blog/         # Video reel and filterable field journal reader
│   ├── contactus/    # Reactive booking & callback inquiry form
│   ├── footer/       # Newsletter signup, links, contact info
│   ├── app-routing.module.ts
│   └── app.module.ts
├── assets/images/    # Expedition photography and icons
├── index.html
└── styles.css        # Global design tokens and shared UI utilities
```

## Getting Started

### Prerequisites

- **Node.js** `^22.22.3` (or `^24.15.0`)
- **npm** `>=8.0.0`

### Install & Run

```bash
npm install
npm start
```

Open `http://localhost:4200/` in your browser.

### Production Build

```bash
npm run build
```

Build artifacts are output to `dist/`.
