# RATI_SHOP (Angular 20 + Tailwind)

A production-ready Angular 20 single-page app template wired for an e-commerce experience. It integrates with a backend at `http://localhost:5098` (OpenAPI v3) and includes routing, services, auth, and basic UI.

## Tech
- Angular 20, Standalone Components
- TailwindCSS 3, PostCSS, Autoprefixer
- HttpClient with JWT auth & interceptors
- Unit tests (Karma/Jasmine)

## Setup
- npm install
- npm start

## Environments
- src/environments/environment.ts — `apiBaseUrl: 'http://localhost:5098'`
- src/environments/environment.prod.ts — same base URL by default

## Services
- AuthService, ProductService, CategoryService, CartService, ReviewService

## Auth
- JWT stored in localStorage key `rati_token`
- Authorization: `Bearer <token>` via AuthInterceptor

## Tests
- npm test

## Notes
This initial pass implements Home and Products pages, global layout, theme, and core services. Other routes are placeholders and can be generated next on request.
