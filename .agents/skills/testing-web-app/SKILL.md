# Finance Tracker Web App - Testing Skill

## Overview
The finance tracker has two apps:
- **mobile/** - React Native + Expo app (for iOS/Android)
- **web/** - Vite + React web app (standalone web version)

## Known Issues
- Expo web build may produce a blank page due to `react-native-web` incompatibility with React 19+. If this happens, use the standalone `web/` Vite app instead.
- The web app uses mock data only (no backend API integration). All data is in `web/src/data.js`.

## Running the Web App Locally

```bash
cd web
npm install
npm run dev      # dev server with hot reload
npm run build    # production build to web/dist/
npm run lint     # ESLint checks
```

To serve the production build locally:
```bash
npx serve web/dist -l 3001
```

## Deploying the Web App

Use the `deploy_frontend` tool with `dir=web/dist` after running `npm run build` in the `web/` directory.

## Testing Checklist

### Home Screen
- Greeting text with user name visible
- Purple balance card with Total Balance, Income, Expense
- Quick action buttons (Add, Transfer, Stats, More)
- Top Spending categories with amounts
- Recent Transactions list

### Transactions Screen
- Search bar filters transactions by title
- Filter tabs (All, Income, Expense) work correctly
- Transaction count and total amount update with filters

### Stats Screen
- Period tabs (Week, Month, 6 Months, Year) are clickable
- Summary cards show Total Income and Total Expense
- Savings Rate with progress bar
- Income vs Expense bar chart renders
- Spending by Category breakdown with percentage bars

### Profile Screen
- User avatar with initials, name, email
- Account, Preferences, Support menu sections
- Notifications and Dark Mode toggles change state on click

### Navigation
- Bottom tab bar switches between all 4 screens
- Active tab is highlighted

## Devin Secrets Needed
None - the web app uses only mock data and requires no authentication or API keys.
