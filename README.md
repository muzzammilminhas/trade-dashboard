# Trade Dashboard

A React-based trading analytics dashboard for reviewing a synthetic XAUUSD ICT liquidity sweep and fair value gap backtest. The app presents performance metrics, equity movement, trade history, setup filtering, and strategy analysis in a dark, chart-focused interface.

**[Live Demo →](https://muzzammilminhas.github.io/trade-dashboard/)**

## Features

- Overview dashboard with total PnL, win rate, profit factor, max drawdown, average risk, and setup hit-rate metrics.
- Interactive tab navigation for Overview, Equity Curve, Trade Log, and Analysis views.
- Recharts-powered cumulative equity curve, per-trade PnL bars, and visual performance summaries.
- Paginated trade log with entry, stop loss, take profit, exit, risk, R multiple, dollar PnL, bias, and direction.
- Setup filter funnel showing how trading days move through sweep detection, FVG detection, entry triggering, and wins.
- Bias breakdown for bullish and bearish trades.
- Expected value and risk metric panels.
- Embedded strategy rules summary for the backtested setup.
- Synthetic data notice explaining that the results are not live-market or broker-verified backtest results.

## Tech Stack

- React 19
- React DOM
- Create React App / react-scripts 5
- Recharts
- JavaScript
- CSS
- npm
- Testing Library
- Web Vitals

## Folder Structure

```text
trade-dashboard/
+-- public/
|   +-- favicon.ico
|   +-- index.html
|   +-- logo192.png
|   +-- logo512.png
|   +-- manifest.json
|   +-- robots.txt
+-- src/
|   +-- App.js
|   +-- App.css
|   +-- App.test.js
|   +-- index.css
|   +-- index.js
|   +-- logo.svg
|   +-- reportWebVitals.js
|   +-- setupTests.js
+-- .gitignore
+-- package-lock.json
+-- package.json
+-- README.md
```

## Installation

Prerequisites:

- Node.js 18 or newer
- npm

This project was checked locally with:

```powershell
node --version
npm --version
```

Observed local versions:

```text
Node.js: v24.15.0
npm: 11.14.1
```

Install dependencies from the project folder:

```powershell
cd "D:\Muzammil\Misc\Projects & Dev\trade-dashboard"
npm install
```

## Run Commands

Start the development server from this folder:

```powershell
$env:BROWSER = "none"
node ".\node_modules\react-scripts\bin\react-scripts.js" start
```

Open the app in the browser:

```text
http://localhost:3000
```

Create a production build from this folder:

```powershell
node ".\node_modules\react-scripts\bin\react-scripts.js" build
```

Run the test command:

```powershell
node ".\node_modules\react-scripts\bin\react-scripts.js" test --watchAll=false
```

Note: `src\App.test.js` is still the default Create React App starter test and does not currently match the dashboard UI. Update that test before using it as a project quality gate.

The direct `node ".\node_modules\react-scripts\bin\react-scripts.js"` commands are used because this local path contains `&` in `Projects & Dev`, which can break npm script execution on Windows. If the project is moved to a path without special shell characters, the standard `npm start`, `npm run build`, and `npm test` commands can also be used.

## Screenshots

### Dashboard Overview

![Trade Dashboard overview](docs/screenshots/dashboard-overview.png)

## Important Repository Notes

- The dashboard data is embedded directly in `src\App.js`.
- No backend server, database connection, API client, or `.env` file is currently required to run this project.
- Do not commit `node_modules/`, `build/`, coverage reports, local `.env` files, editor settings, npm logs, or temporary cache folders.
- `package-lock.json` should be committed because it locks the exact npm dependency versions.
- `docs/screenshots/dashboard-overview.png` is a committed documentation asset for the README.

## Author

Muzammil Minhas
