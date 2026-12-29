<p align="center">
  <img src="./assets/logo.png" alt="TuitionPack logo" width="88" />
</p>

# TuitionPack

**Turn confusing financial aid letters into a clear four-year plan.**

Built for **Cosmo Hacks 2026** (**Middle/High School Division**) — targeting *Tech for Student & Community Life* and the *GradBuddy* education-finance track.

## What Problem It Solves

High school students and families comparing college offers receive inconsistent financial aid letters and face dozens of funding choices (scholarships, part-time work, AP/dual-enrollment credits, commuter vs. dorm housing, and loans). Most students either guess or get stuck with high student debt because they cannot compare true net cost and realistic weekly time tradeoffs side by side.

## Key Features

- **Side-by-Side Offer Comparison:** Compare multiple colleges with housing toggles (*dorm*, *shared off-campus*, *commuter*), need/merit grants, graduation rates, and a live **stacked 4-year cost SVG chart**.
- **Exact 0/1 Knapsack Funding Optimizer:** Inspired by optimization modeling for big life decisions, TuitionPack uses a **dynamic programming solver** (`src/optimizer.js`) scaled to 0.5-hour increments to find the highest risk-adjusted expected funding bundle within a student's weekly time budget and acceptance-odds threshold.
- **Live Pareto Frontier Chart:** Visualize how every extra hour per week translates into expected annual funding, and see whether your manual selection is optimal or over capacity.
- **10-Year vs. 5-Year Loan Payoff Simulator:** Plot remaining loan balance curves, total interest paid, monthly payments, and payment-to-income affordability status against expected starting salary.
- **Counselor & Family Report:** Print/save a clean PDF summary sheet, export/import your plan as JSON, and persist automatically in `localStorage`.
- **Live GradBuddy API Integration (`https://plan.gradbuddy.io`):** No API key required. Browse real U.S. colleges (`GET /v1/colleges`), majors, and projected starting salaries (`GET /v1/colleges/{unit_id}/majors`), then run a live **two-step `POST /v1/plan` HiGHS-WASM comparison** (baseline vs. your TuitionPack knapsack pack, preserving GradBuddy's estimated aid) and open the returned **signed official `gradbuddy.io` share link** or import the college straight into Compare.

## How the Optimizer Works

Each funding option `i` has:
- `annualValue`: stated annual dollar benefit
- `probability`: estimated odds of receiving/sustaining it (0–1)
- `weeklyHours`: realistic weekly time cost (rounded to `0.5h` units)

We maximize risk-adjusted expected value:

$$\max \sum_{i} x_i \cdot (\text{annualValue}_i \cdot \text{probability}_i) \quad \text{s.t.} \quad \sum_{i} x_i \cdot \text{weeklyHours}_i \le H_{\max},\; x_i \in \{0, 1\}$$

The dynamic programming table `dp[i][w]` finds the exact optimum in `O(n * 2 * H_max)` time, then backtracks the chosen bundle and builds the Pareto frontier curve from `0` to `24` hours/week.

## Screenshots

![TuitionPack cover](./screenshots/devpost-cover.png)

| Compare & Cost Breakdown | Funding Knapsack (0/1 DP + Pareto) |
|---|---|
| ![Compare view](./screenshots/01-compare.png) | ![Funding Knapsack view](./screenshots/02-knapsack.png) |

| 5-Year / 10-Year Loan Payoff | Live GradBuddy API Optimizer |
|---|---|
| ![Payoff view](./screenshots/03-payoff.png) | ![GradBuddy live plan comparison](./screenshots/04-gradbuddy.png) |

## Project Structure

```text
tuitionpack/
├── index.html          # Semantic UI shell, tabs, and add/edit dialogs
├── styles.css          # Design tokens, responsive grid, print report CSS
├── src/
│   ├── data.js         # Curated illustrative student scenarios
│   ├── optimizer.js    # 0/1 Knapsack DP solver, Pareto curve & loan math
│   ├── charts.js       # Zero-dependency SVG bar, Pareto & payoff charts
│   ├── api.js          # Optional GradBuddy API connector
│   └── app.js          # State management, UI rendering, localStorage
├── DEVPOST_SUBMISSION.md
└── DEMO_VIDEO_SCRIPT.md
```

## Run Locally

No build step or external packages are required. From this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## AI Disclosure

AI coding assistance was used to accelerate scaffolding, UI styling, and documentation. All optimization logic, financial formulas, and presets were reviewed, structured, and verified directly so the project architecture is clean, transparent, and easy to explain.
