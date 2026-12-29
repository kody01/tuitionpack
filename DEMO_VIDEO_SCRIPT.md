# Demo Video Script — TuitionPack (2:25 target)

> **CRITICAL RULE:** Cosmo Hacks requires you to **state your division at the start of the video**, or your project is ineligible for prizes.

---

### 0:00 – 0:15 | Division & Problem Hook
*(Screen: Open `index.html` on the **Compare** tab showing `First-Gen STEM Student` preset)*

> "Hi everyone! I'm competing in the **Middle/High School division** for Cosmo Hacks 2026.  
> Every year, high school students try to compare confusing college financial aid letters, scholarships, and student loans — and often end up with way more debt than they need. So I built **TuitionPack**, a smart college funding optimizer."

### 0:15 – 0:50 | Side-by-Side Offer Comparison
*(Action: Scroll briefly over the 3 school cards, switch housing on `State Flagship University` from Dorm to Commuter, point at the stacked bar chart updating live)*

> "Here on the Compare tab, I can load realistic student scenarios or add my own colleges. TuitionPack breaks down every offer into grants, my funding pack, family contribution, and remaining four-year debt.  
> Watch what happens when I switch housing from dorm to commuter — the stacked cost chart, total debt, monthly loan payment, and debt-to-salary ratio all recalculate instantly."

### 0:50 – 1:35 | Funding Knapsack Optimizer (The Core Algorithm)
*(Action: Switch to **Funding Knapsack** tab. Drag Max Weekly Hours from 14 to 10, drag Min Acceptance Odds to 60%, then click **Auto-pack optimal bundle**)*

> "The core idea behind TuitionPack is an **exact 0/1 knapsack dynamic programming optimizer**. Each scholarship, grant, AP credit, or part-time job has an annual value, realistic acceptance odds, and a weekly time cost.  
> Instead of guessing, I set my weekly hours limit and minimum odds floor — and the solver plots the full **Pareto frontier** of hours versus expected funding. When I click **Auto-pack optimal bundle**, it finds the exact combination that maximizes risk-adjusted expected funding without burning me out."

### 1:35 – 2:00 | 10-Year vs. 5-Year Loan Payoff
*(Action: Switch to **10-Yr Payoff** tab. Toggle between **10-year standard** and **5-year aggressive**)*

> "Next, on the Payoff tab, students can see what that debt actually feels like after graduation. I can compare a standard 10-year plan against an aggressive 5-year plan, check total interest paid, and see whether the monthly payment stays under the healthy 8% of gross income benchmark."

### 2:00 – 2:35 | Live GradBuddy API, Report & Close
*(Action: Switch to **GradBuddy & Report** tab. Show `Live: highs-wasm` badge, select `University of Minnesota-Twin Cities` and a major, click **Run live GradBuddy plan**, highlight the Baseline vs. With TuitionPack bundle savings and signed `gradbuddy.io` link, then click **Add college to Compare**.)*

> "And here's the best part: TuitionPack plugs straight into the **live GradBuddy API**. I pick any real U.S. college and major, load its projected starting pay, and run **two live HiGHS-WASM optimizations** side by side — GradBuddy's baseline versus GradBuddy *with* my TuitionPack knapsack bundle. It preserves GradBuddy's estimated grants, shows the exact interest saved, returns a signed official GradBuddy share link, and lets me import the real offer straight into my comparison chart.  
> TuitionPack runs with zero build steps and zero external frameworks, and families can print a clean PDF report anytime. Thanks for watching!"
