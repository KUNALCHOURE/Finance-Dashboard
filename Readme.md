# FiniTrack

## Overview
FiniTrack is a modern financial dashboard application designed to help users manage their finances effectively. It provides insights into spending habits, tracks transactions, and visualizes financial data through interactive charts and graphs.

## Features
- **Dashboard Overview**: Get a quick summary of your financial health.
- **Transaction Management**: Add, edit, and view transactions.
- **Insights**: Analyze spending trends and breakdowns.
- **Dark Mode**: Toggle between light and dark themes.
- **Filters**: Search and filter transactions by type, category, and date.

## Tech Stack
- **Frontend**: React, Vite, TailwindCSS, Material-UI
- **State Management**: React Context API

## Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the `Frontend` directory:
   ```bash
   cd Frontend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure
```
Frontend/
├── public/                # Static assets
├── src/
│   ├── assets/           # Images and other assets
│   ├── components/       # Reusable React components
│   ├── context/          # Context API for state management
│   ├── data/             # Mock data for transactions
│   ├── pages/            # Page-level components
│   ├── utils/            # Utility functions
│   ├── App.jsx           # Main application component
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles
├── package.json          # Project metadata and scripts
├── vite.config.js        # Vite configuration
└── eslint.config.js      # ESLint configuration
```

## Mock Data
The application uses mock data for transactions, which can be found in `src/data/mockData.js`. This data simulates real-world financial transactions for testing purposes.

## Context API
The application state is managed using React Context API. The `AppContext` in `src/context/AppContext.jsx` handles global state, including transactions, filters, and theme settings.

## Scripts
- `npm run dev`: Start the development server.
- `npm run build`: Build the application for production.
- `npm run preview`: Preview the production build.
- `npm run lint`: Run ESLint to check for code quality.

## Dependencies
### Main Dependencies
- React
- Material-UI
- TailwindCSS

### Dev Dependencies
- Vite
- ESLint

