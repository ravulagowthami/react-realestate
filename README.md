# RealEstate React + TypeScript

A complete React conversion of the RealEstate real-estate website. The app uses reusable components, typed mock data, React Router, local browser persistence, and responsive styling.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Structure

```text
src/
├── components/   # Shared layout, cards, forms and UI
├── context/      # Typed global UI and persisted state
├── data/         # Property, agent and editorial records
├── pages/        # Route-level React components
├── styles/       # Shared responsive styles
└── types/        # Domain models
```

The authentication, messages, forms, favorites and comparisons are front-end demonstrations. Production use requires a real API and secure server-side authentication.
