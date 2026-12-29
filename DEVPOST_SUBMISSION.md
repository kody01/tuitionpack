# Devpost Submission — TuitionPack

> **Remember before submitting on Devpost:**
> 1. Push `tuitionpack/` to a **public GitHub repository** with commits made during the build window (Dec 19, 2026 – Jan 18, 2027).
> 2. Record a **2–3 minute demo video** and **state "Middle/High School division" at the very start** (mandatory for prize eligibility!).
> 3. Submit on Devpost before **January 18, 2027 @ 11:00 PM GMT+1 (4:00 PM CST)**.
> 4. Join the Cosmo Hacks Discord and set your division + country in your registration questions.

---

## Project Name
**TuitionPack**

## Tagline
Turn financial aid letters into a clear four-year plan with an exact 0/1 knapsack funding optimizer.

## Tracks / Division
- **Division:** Middle/High School
- **Main Theme:** Tech for Student & Community Life
- **Sponsor Track:** GradBuddy — Best High School Project & Best Overall Project

## Inspiration
High school students comparing college offers often drown in inconsistent financial aid letters, confusing loan terms, and dozens of scholarship or part-time job choices. Even when families make a spreadsheet, they usually forget two critical factors: **acceptance probability** (a long-shot essay isn't guaranteed money) and **weekly time limits** (working too many hours hurts grades).

## What It Does
**TuitionPack** is a zero-build, privacy-first web workbench that helps high school students make smarter decisions about paying for college:
1. **Compare offers side by side:** Toggle dorm, shared off-campus, or commuter housing, edit grants and tuition, and see true 4-year net debt in a live stacked SVG breakdown.
2. **Optimize your funding mix with 0/1 Knapsack DP:** Enter scholarships, grants, AP/dual-enrollment credits, and part-time jobs with their annual value, odds, and weekly hours. Click **Auto-pack optimal bundle** to compute the exact risk-adjusted bundle that maximizes funding without exceeding your weekly hours cap.
3. **Explore the Pareto frontier:** A live SVG curve shows how every extra hour per week adds expected funding — making burnout vs. savings tradeoffs immediately visible.
4. **Simulate 10-year vs. 5-year loan payoff:** Compare remaining balance curves, total interest paid, monthly payments, and payment-to-income affordability warnings.
5. **Live GradBuddy API Two-Stage Optimization:** Browse real U.S. colleges, majors, and starting salaries directly from `https://plan.gradbuddy.io` (no API key required). TuitionPack runs **two live `POST /v1/plan` HiGHS-WASM optimizations** (baseline vs. your active TuitionPack knapsack bundle, carefully preserving GradBuddy's estimated financial aid) to show exact total-repayment savings, import real schools into Compare, and return a **signed official `gradbuddy.io` share link**.
6. **Print a family & counselor report:** Generate a clean printable PDF summary or export/import plans as JSON.

## How We Built It
- **Frontend:** Vanilla HTML5, modern CSS (responsive layout + dedicated `@media print` report stylesheet), and modular ES JavaScript — zero frameworks, zero build step, instant load.
- **Algorithms (`src/optimizer.js`):** Exact 0/1 knapsack dynamic program scaled to 0.5-hour increments, Pareto frontier curve generator, and standard fixed-rate loan amortization formulas.
- **Visualizations (`src/charts.js`):** Custom zero-dependency SVG stacked bar chart, Pareto frontier area chart, and multi-line amortization chart.
- **Data & Persistence (`src/data.js`, `src/api.js`):** Illustrative high-school demo scenarios saved locally in `localStorage`, plus an optional GradBuddy API adapter.

## Challenges & What We Learned
- Modeling **continuous half-hour weekly commitments** cleanly inside a discrete DP table (`SCALE = 2`).
- Balancing **expected value vs. face value** so students can see the difference between guaranteed AP credits / steady campus jobs and low-odds national scholarships.
- Designing crisp, legible financial SVG charts without relying on heavy third-party charting libraries.

## AI Use Disclosure
AI tools were used to help scaffold code, refine UI layout/CSS, and draft documentation. Every component — especially the knapsack solver, financial formulas, and chart math — is kept small, readable, and dependency-free so it can be directly understood, verified, and explained.

## What's Next
- Direct live sync with the GradBuddy college-cost dataset when API credentials are configured.
- PDF award-letter parser to auto-fill tuition, grants, and housing directly from uploaded letters.
- Multi-currency support for international students comparing domestic vs. study-abroad options.
