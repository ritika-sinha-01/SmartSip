# SmartSIP

**Invest Smarter — A Guided Mutual Fund SIP Discovery, Mandate Simulation & Portfolio Management Prototype**

![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat-square&logo=react&logoColor=0B1F3A)
![Vite](https://img.shields.io/badge/Vite-8.4.1-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7.18.7-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Lucide React](https://img.shields.io/badge/Lucide_React-1.88.0-1F8A4C?style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-ESM-F7DF1E?style=flat-square&logo=javascript&logoColor=0B1F3A)

> [!IMPORTANT]
> **Frontend Product Prototype — Illustrative Demo Environment**
> SmartSIP is a client-side frontend prototype built for product design and interactive demonstration. All mutual fund names, NAVs, historical CAGRs, expense ratios, and portfolio valuations are **illustrative demo data**. UPI AutoPay, bank e-NACH mandates, SIP activation, and installment failure recovery are **locally simulated in React state**. **No real financial transactions, payment gateways, backend APIs, or user authentication are executed.**

---

## Overview

**SmartSIP** is a modern wealth-tech web application prototype crafted with a clean white, navy, and emerald-green design system. It guides beginner and everyday retail investors through the full lifecycle of a Systematic Investment Plan (SIP)—from comparing mutual funds without financial jargon to configuring a monthly SIP, reviewing order details, authorizing a simulated payment mandate, and handling installment payment failures cleanly.

---

## Problem Statement

First-time mutual fund investors frequently drop off during SIP onboarding because existing investment platforms present:
- **Dense financial jargon** without plain-English explanations of risk, category differences, or investment horizons.
- **Fragmented workflows** that jump between fund research, calculator tools, and order screens without clear context.
- **Opaque payment and mandate errors** that leave users unsure what failed or how to recover a missed SIP installment.

---

## Product Objectives

1. **Simplify Fund Discovery**: Pair illustrative fund metrics with beginner-friendly plain-English summaries, category filters, risk indicators, and transparent expense ratios.
2. **Provide a Guided SIP Journey**: Break SIP setup into four clear, reversible steps (`Setup → Review → Mandate → Activated`) with inline validation and illustrative compound projections.
3. **Demonstrate Resilient Payment UX**: Model both successful and failed mandate authorizations as well as installment failure recovery in a safe sandbox environment.
4. **Deliver Responsive Fintech Polish**: Ensure consistent typography, accessible controls, and zero horizontal overflow across desktop, laptop, tablet, and mobile viewports.

---

## Key Features

- **Personalized Wealth Dashboard (`/`)**
  - Dynamic **Portfolio Overview** summary cards (`Total Invested`, `Current Portfolio Value`, `Overall Returns`, and `Monthly SIP Commitment`) computed in real time from active and paused SIP state.
  - **My Active SIPs** table (desktop/tablet) and stacked card view (mobile) with one-click `+₹500` step-up, `Pause` / `Resume` controls, and simulated installment failure/recovery testing.
  - **Popular Mutual Funds** grid with live search and category filter pills.
- **Explore Mutual Funds (`/explore`)**
  - Catalog of **13 illustrative demo mutual funds** across `Large Cap`, `Mid Cap`, `Small Cap`, `Flexi Cap`, `Index Fund`, `Hybrid`, `ELSS Tax Saver`, and `Liquid Debt`.
  - **Beginner's Quick Guide** explaining core fund categories in plain language.
  - Live search by fund name/AMC/category, **Category** pills (`All`, `Large Cap`, `Mid Cap`, `Small Cap`, `Flexi Cap`, `Index Fund`), **Risk Level** pills (`Low`, `Moderate`, `High`, `Very High`), and sorting (`Popularity`, `3Y Returns`, `5Y Returns`, `Lowest Minimum SIP`), plus loading skeletons and empty-state filter resets.
  - **Fund Details Modal** presenting overview, investment objective, illustrative `1Y`/`3Y`/`5Y` returns, expense ratio, minimum SIP, risk explanation, disclaimer, and direct `Start SIP` preselection.
- **4-Step Guided SIP Creation Journey (`StartSipModal`)**
  - **Step 1 — Setup**: Preselected fund support, amount presets (`₹1,000`, `₹2,500`, `₹5,000`, `₹10,000`), minimum-SIP validation, ordinal debit date (`1st`–`25th`), goal selector, preferred payment method, and interactive `3Y`/`5Y`/`10Y` illustrative projection preview.
  - **Step 2 — Review Order**: Structured verification of fund name, monthly amount, debit date, `Monthly` frequency, payment method, risk disclaimer, and **Back & Edit** navigation.
  - **Step 3 — Mandate Authorization (Demo)**: Simulated `UPI AutoPay (Demo)` and `Bank Mandate (Demo)` options with loading state, successful authorization, and a **Simulate Failure** path displaying an error explanation and **Retry Authorization** action.
  - **Step 4 — SIP Activation (Demo)**: Generates a demo SIP reference ID (`SIP-DEMO-XXXXXX`), displays the next installment date, adds the new SIP to local state, and links directly to **Manage SIP** (`/sips`).
- **SIP Management & Failure Recovery (`/sips`)**
  - Unified management page reusing `SummaryCards` and `ActiveSipsSection` with `Simulate Failure`, `Payment Failed` status alert, clear recovery next steps, and idempotent `Retry Payment` handling, plus a clean zero-SIPs empty state.

---

## Complete SIP User Journey

```mermaid
flowchart TD
    A["Dashboard (/) or Explore Funds (/explore)"] -->|"View Details"| B["Fund Details Modal"]
    A -->|"Click Start a SIP / Start SIP"| C["Step 1: Setup (Fund, Amount, Date, Goal, Method)"]
    B -->|"Click Start SIP (Preselected Fund)"| C
    C -->|"Invalid or Below Min SIP"| C1["Inline Validation Alert"]
    C1 --> C
    C -->|"Valid Amount — Continue to Review"| D["Step 2: Review Order & Risk Disclaimer"]
    D -->|"Back & Edit"| C
    D -->|"Continue to Mandate"| E["Step 3: Mandate Authorization (UPI AutoPay / Bank Mandate Demo)"]
    E -->|"Simulate Failure"| F["Authorization Failed + Error Explanation"]
    F -->|"Retry Authorization"| G["Step 4: SIP Activated (SIP-DEMO-XXXXXX)"]
    E -->|"Authorize Mandate"| G
    G -->|"Click Manage SIP"| H["My SIPs (/sips) & Active SIPs State"]
    H -->|"Simulate Failure"| I["Payment Failed Alert + Next Steps"]
    I -->|"Retry Payment (Idempotent)"| H
    H -->|"Pause / Resume / +₹500 Step-Up"| H
```

---

## Visual Showcase

### Core Workspace & Fund Discovery

| Wealth Dashboard (`/`) | Explore Mutual Funds — Guide & Filters (`/explore`) |
| :---: | :---: |
| ![SmartSIP Wealth Dashboard](./screenshots/dashboard.png) | ![Explore Mutual Funds Search and Filters](./screenshots/explore-funds-filters.png) |
| *Personalized greeting, illustrative demo banner, and live-calculated Portfolio Overview summary cards.* | *Beginner's Quick Guide, fund search input, sorting dropdown, and category/risk filter pills.* |

### Fund Catalog & SIP Creation Journey

| Explore Mutual Funds — Fund Cards (`/explore`) | Step 1: Guided SIP Setup Modal |
| :---: | :---: |
| ![Explore Mutual Funds Cards Grid](./screenshots/explore-funds.png) | ![Guided SIP Setup Modal](./screenshots/sip-setup.png) |
| *Fund cards displaying category, risk badge, illustrative 3Y/5Y CAGR, minimum SIP, View Details, and Start SIP actions.* | *4-step progress indicator with preselected fund, amount presets, debit date, investment goal, and payment method.* |

### Activation & Ongoing SIP Management

| Step 4: SIP Activation Confirmation | My SIPs Management (`/sips`) |
| :---: | :---: |
| ![SIP Activated Confirmation](./screenshots/sip-activated.png) | ![My SIPs Management View](./screenshots/my-sips.png) |
| *Simulated activation confirmation showing demo SIP reference ID, next installment date, and Manage SIP navigation.* | *Active SIPs table with reference IDs, mandate methods, `+₹500` step-up, `Pause`, and `Simulate Failure` controls.* |

---

## Technology Stack

| Layer | Technology | Version | Purpose |
| --- | --- | --- | --- |
| UI Library | React | `^19.3.1` | Component-driven interface & local state management |
| Build Tool | Vite | `^8.4.1` | Fast ES-module dev server & production bundler |
| Styling | Tailwind CSS (`@tailwindcss/vite`) | `^4.3.5` | Utility-first responsive layout & custom fintech tokens |
| Routing | React Router (`react-router-dom`) | `^7.18.7` | Client-side routing across `/`, `/explore`, and `/sips` |
| Icons | Lucide React | `^1.88.0` | Crisp vector iconography across navigation, cards & modals |
| Language | JavaScript (ESM) | ES2022+ | Application logic, formatters, and illustrative projections |

---

## Project Structure

```text
Nubra-SmartSIP/
├── public/
│   └── favicon.svg
├── screenshots/
│   ├── dashboard.png
│   ├── explore-funds-filters.png
│   ├── explore-funds.png
│   ├── my-sips.png
│   ├── sip-activated.png
│   └── sip-setup.png
├── src/
│   ├── components/
│   │   ├── ActiveSipsSection.jsx      # Active SIPs table/cards, step-up, pause/resume & failure recovery
│   │   ├── DemoBadge.jsx              # Demo Data badge and illustrative mode banner
│   │   ├── FundDetailsModal.jsx       # Fund overview, objective, returns, disclaimer & Start SIP action
│   │   ├── PopularFundsSection.jsx    # Dashboard curated funds grid with category/search filters
│   │   ├── SipProgressStepper.jsx     # 4-step SIP journey progress bar
│   │   ├── StartSipModal.jsx          # 4-step SIP setup, review, mandate simulation & activation modal
│   │   └── SummaryCards.jsx           # Portfolio Overview KPI cards derived from local SIP state
│   ├── data/
│   │   └── mockDashboard.js           # 13 illustrative mutual funds, initial demo SIPs & filter options
│   ├── layouts/
│   │   └── DashboardLayout.jsx        # Responsive sidebar, mobile slide-over drawer, header & footer
│   ├── pages/
│   │   ├── DashboardPage.jsx          # Main Wealth Dashboard view (/)
│   │   ├── ExploreFundsPage.jsx       # Mutual fund discovery catalog (/explore)
│   │   └── MySipsPage.jsx             # Dedicated SIP management view (/sips)
│   ├── utils/
│   │   └── formatters.js              # INR/NAV/percentage formatters, SIP projection & demo ref generator
│   ├── App.jsx                        # Root routes, local SIP state, toast feedback & action handlers
│   ├── index.css                      # Tailwind CSS v4 import and custom navy/emerald theme tokens
│   └── main.jsx                       # React 19 + BrowserRouter entry point
├── index.html                         # HTML shell ("SmartSIP | Invest Smarter")
├── package.json                       # Project scripts and dependencies
├── package-lock.json
└── vite.config.js                     # Vite configuration with React & Tailwind CSS v4 plugins
```

---

## Installation & Setup

### Prerequisites
- **Node.js** (v20.19+ or v22.12+ recommended for Vite 8)
- **npm**

### 1. Clone the repository
```bash
git clone <your-repository-url>
cd Nubra-SmartSIP
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```
Open **http://localhost:5173** in your browser.

### 4. Build for production
```bash
npm run build
```

### 5. Preview the production build locally
```bash
npm run preview
```

---

## Demo Environment & Disclaimers

- **Illustrative Data Only**: All 13 mutual funds in [`src/data/mockDashboard.js`](./src/data/mockDashboard.js) and initial SIP holdings are fictional/illustrative demo entries.
- **No Guaranteed Returns**: Compound corpus previews (`projectSipCorpus` in [`src/utils/formatters.js`](./src/utils/formatters.js)) and historical CAGR figures are strictly educational simulations.
- **Simulated Payments & Mandates**: `UPI AutoPay (Demo)` and `Bank Mandate (Demo)` authorizations, mandate failures, and installment payment retries operate purely on local React state inside [`src/App.jsx`](./src/App.jsx). No external payment gateway, banking API, or database is connected.

---

## Testing & Validation

The following checks were executed and verified against the implemented codebase:

- **Production Build (`npm run build`)**: Passed with exit code `0` (`vite build`, `2,231` modules transformed, `0` build errors).
- **Automated Headless Browser Verification**:
  - Verified all routes (`/`, `/explore`, `/sips`) load with HTTP `200`, `0` console errors, `0` uncaught React runtime errors, and compiled Tailwind CSS v4 styling.
  - Verified Dashboard calculations, `+₹500` step-up, `Pause` / `Resume`, search, and category filters.
  - Verified Explore Funds search, category/risk filters, all 4 sorting modes, loading skeleton, empty state reset, Fund Details modal, and fund preselection into the SIP wizard.
  - Verified the complete 4-step SIP creation flow (`Setup → Review → Mandate → Activated`), minimum-SIP validation, **Back & Edit**, simulated mandate failure + **Retry Authorization**, and **Manage SIP** navigation.
  - Verified installment failure simulation, `Payment Failed` alert, and idempotent **Retry Payment** recovery without duplicate installment counting, plus the zero-SIPs empty state on `/` and `/sips`.
  - Verified responsive layouts with `0` horizontal overflow across `1440×900`, `1366×768`, `768×1024`, `390×844`, and `360×800` viewports.

---

## Deployment

**Live Prototype:** https://smart-sip-nine.vercel.app/

**GitHub Repository:** https://github.com/ritika-sinha-01/SmartSip
---

## Future Enhancements

- Connect a backend API and database for persistent user portfolios, SIP mandates, and transaction ledgers.
- Add user authentication, onboarding, and KYC status workflows.
- Integrate interactive performance and asset-allocation charts for portfolio analytics.
- Expand goal-based SIP planners with inflation-adjusted target tracking.
- Add automated unit and end-to-end test scripts (`Vitest` / `Playwright`) to `package.json`.

---

## Project Information & Author

- **Project Name**: SmartSIP
- **Author**: **Ritika Sinha**
- **Type**: Fintech Frontend Product Prototype
- **Repository Folder**: `Nubra-SmartSIP`
