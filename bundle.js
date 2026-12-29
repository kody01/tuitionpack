(() => {
"use strict";
// --- data.js ---
// Curated realistic sample scenarios for instant demo and exploration.
// All figures are illustrative US higher-education estimates (annualized unless noted)
// so high school students can immediately compare net cost, aid, and debt tradeoffs.

const PRESET_SCENARIOS = {
  "first-gen-stem": {
    id: "first-gen-stem",
    name: "First-Gen STEM Student",
    subtitle: "Comparing a public flagship, a private grant-heavy university, and a 2+2 community college transfer path.",
    profile: {
      expectedSalary: 78000,
      interestRate: 5.5,
      maxWeeklyHours: 14,
      minProbability: 0.45,
      familyContribution: 4500,
      years: 4
    },
    schools: [
      {
        id: "state-flagship",
        name: "State Flagship University",
        location: "In-state public",
        years: 4,
        tuition: 13800,
        housing: 12400,
        booksAndMisc: 2400,
        needGrant: 6800,
        meritGrant: 3000,
        workStudyCap: 3200,
        livingOption: "dorm",
        livingSavings: { dorm: 0, shared: 2600, commuter: 9200 },
        gradRate: 78
      },
      {
        id: "private-merit",
        name: "Alder Private Institute",
        location: "Private nonprofit",
        years: 4,
        tuition: 48200,
        housing: 15800,
        booksAndMisc: 2800,
        needGrant: 24500,
        meritGrant: 16000,
        workStudyCap: 3800,
        livingOption: "dorm",
        livingSavings: { dorm: 0, shared: 3200, commuter: 0 },
        gradRate: 89
      },
      {
        id: "community-transfer",
        name: "Community College + Transfer",
        location: "2 yrs CC + 2 yrs State",
        years: 4,
        tuition: 9400,
        housing: 9600,
        booksAndMisc: 2100,
        needGrant: 5200,
        meritGrant: 1800,
        workStudyCap: 2800,
        livingOption: "commuter",
        livingSavings: { dorm: 0, shared: 2100, commuter: 6800 },
        gradRate: 72
      }
    ],
    fundingItems: [
      {
        id: "ap-credits",
        name: "AP / Dual-Enrollment Credits (15 cr)",
        category: "Academic",
        annualValue: 3200,
        weeklyHours: 0,
        probability: 0.95,
        selected: true,
        note: "Trims roughly one semester of introductory coursework."
      },
      {
        id: "regional-stem",
        name: "Regional STEM Merit Scholarship",
        category: "Scholarship",
        annualValue: 4000,
        weeklyHours: 2.0,
        probability: 0.65,
        selected: true,
        note: "Essay + transcript renewal each year."
      },
      {
        id: "campus-lab",
        name: "Campus CS / Lab Assistant",
        category: "Work",
        annualValue: 4800,
        weeklyHours: 8.5,
        probability: 0.85,
        selected: true,
        note: "Builds resume experience while covering living expenses."
      },
      {
        id: "local-civic",
        name: "Local Civic Foundation Award",
        category: "Scholarship",
        annualValue: 2200,
        weeklyHours: 1.5,
        probability: 0.72,
        selected: false,
        note: "Community service award open to local high school seniors."
      },
      {
        id: "national-essay",
        name: "National Essay Competition",
        category: "Scholarship",
        annualValue: 6500,
        weeklyHours: 3.5,
        probability: 0.25,
        selected: false,
        note: "High payout, but low odds; solver weighs expected value."
      },
      {
        id: "weekend-retail",
        name: "Off-Campus Weekend Shift",
        category: "Work",
        annualValue: 5400,
        weeklyHours: 11.0,
        probability: 0.95,
        selected: false,
        note: "Reliable cash, heavy weekly time tradeoff during midterms."
      },
      {
        id: "summer-intern",
        name: "Paid Summer Bridge / Internship",
        category: "Work",
        annualValue: 3600,
        weeklyHours: 3.0,
        probability: 0.70,
        selected: true,
        note: "Annualized net savings across summer weeks."
      },
      {
        id: "first-gen-micro",
        name: "First-Gen Textbook & Tech Microgrant",
        category: "Grant",
        annualValue: 1100,
        weeklyHours: 0.5,
        probability: 0.88,
        selected: true,
        note: "Covers laptop upkeep and lab manuals."
      }
    ]
  },

  "state-vs-private": {
    id: "state-vs-private",
    name: "In-State vs. Out-of-State",
    subtitle: "Testing whether a higher-ranked out-of-state school pays off against a lower-debt local offer.",
    profile: {
      expectedSalary: 68000,
      interestRate: 6.2,
      maxWeeklyHours: 12,
      minProbability: 0.5,
      familyContribution: 8000,
      years: 4
    },
    schools: [
      {
        id: "local-honors",
        name: "Metro Honors College",
        location: "In-state commuter/dorm",
        years: 4,
        tuition: 11200,
        housing: 11500,
        booksAndMisc: 2200,
        needGrant: 3200,
        meritGrant: 6000,
        workStudyCap: 2500,
        livingOption: "shared",
        livingSavings: { dorm: 0, shared: 2800, commuter: 8400 },
        gradRate: 80
      },
      {
        id: "out-of-state",
        name: "Coastal Public University",
        location: "Out-of-state public",
        years: 4,
        tuition: 36400,
        housing: 14600,
        booksAndMisc: 2600,
        needGrant: 4500,
        meritGrant: 7500,
        workStudyCap: 3000,
        livingOption: "dorm",
        livingSavings: { dorm: 0, shared: 2400, commuter: 0 },
        gradRate: 84
      },
      {
        id: "lac-grant",
        name: "Northbridge Liberal Arts",
        location: "Private nonprofit",
        years: 4,
        tuition: 52000,
        housing: 15200,
        booksAndMisc: 2600,
        needGrant: 26000,
        meritGrant: 17500,
        workStudyCap: 3200,
        livingOption: "dorm",
        livingSavings: { dorm: 0, shared: 1900, commuter: 0 },
        gradRate: 90
      }
    ],
    fundingItems: [
      {
        id: "honors-stipend",
        name: "Honors Program Study Stipend",
        category: "Grant",
        annualValue: 2500,
        weeklyHours: 1.0,
        probability: 0.85,
        selected: true,
        note: "Automatic if maintaining 3.3+ GPA."
      },
      {
        id: "library-desk",
        name: "Library Circulation Desk",
        category: "Work",
        annualValue: 3400,
        weeklyHours: 7.0,
        probability: 0.92,
        selected: true,
        note: "Quiet shifts that often allow light reading."
      },
      {
        id: "music-ensemble",
        name: "Performance Ensemble Award",
        category: "Scholarship",
        annualValue: 2000,
        weeklyHours: 3.0,
        probability: 0.75,
        selected: false,
        note: "Weekly rehearsal commitment."
      },
      {
        id: "alumni-essay",
        name: "Alumni Association Scholarship",
        category: "Scholarship",
        annualValue: 3500,
        weeklyHours: 1.5,
        probability: 0.55,
        selected: true,
        note: "One strong personal essay renews annually."
      },
      {
        id: "tutor-peer",
        name: "Peer Writing & Math Tutor",
        category: "Work",
        annualValue: 2900,
        weeklyHours: 5.0,
        probability: 0.85,
        selected: false,
        note: "Flexible evening schedule near finals."
      },
      {
        id: "ap-waiver",
        name: "CLEP / AP Credit Waiver",
        category: "Academic",
        annualValue: 2100,
        weeklyHours: 0,
        probability: 0.98,
        selected: true,
        note: "Immediate tuition savings via exam credits."
      }
    ]
  },

  "debt-free-plan": {
    id: "debt-free-plan",
    name: "Minimal-Debt Blueprint",
    subtitle: "Built for a student targeting under $12,000 total debt at graduation with realistic part-time hours.",
    profile: {
      expectedSalary: 58000,
      interestRate: 5.0,
      maxWeeklyHours: 15,
      minProbability: 0.6,
      familyContribution: 3000,
      years: 4
    },
    schools: [
      {
        id: "regional-state",
        name: "Valley Regional State",
        location: "In-state public",
        years: 4,
        tuition: 9800,
        housing: 10200,
        booksAndMisc: 1900,
        needGrant: 5400,
        meritGrant: 2400,
        workStudyCap: 3400,
        livingOption: "commuter",
        livingSavings: { dorm: 0, shared: 2500, commuter: 7800 },
        gradRate: 71
      },
      {
        id: "tech-poly",
        name: "Oakridge Polytechnic",
        location: "Public technical",
        years: 4,
        tuition: 12900,
        housing: 11800,
        booksAndMisc: 2300,
        needGrant: 6200,
        meritGrant: 3200,
        workStudyCap: 3600,
        livingOption: "shared",
        livingSavings: { dorm: 0, shared: 2900, commuter: 8100 },
        gradRate: 79
      }
    ],
    fundingItems: [
      {
        id: "community-service",
        name: "Community Service Scholarship",
        category: "Scholarship",
        annualValue: 2500,
        weeklyHours: 1.5,
        probability: 0.8,
        selected: true,
        note: "Local rotary & civic groups."
      },
      {
        id: "coop-work",
        name: "Campus IT Helpdesk",
        category: "Work",
        annualValue: 4600,
        weeklyHours: 9.0,
        probability: 0.88,
        selected: true,
        note: "Steady hours, directly on campus."
      },
      {
        id: "ra-housing",
        name: "Resident Advisor Housing Credit",
        category: "Work",
        annualValue: 4200,
        weeklyHours: 6.0,
        probability: 0.62,
        selected: false,
        note: "Offsets dorm costs starting sophomore year."
      },
      {
        id: "textbook-coop",
        name: "Open Textbook / Rental Strategy",
        category: "Academic",
        annualValue: 900,
        weeklyHours: 0,
        probability: 0.99,
        selected: true,
        note: "Library reserves + used rentals."
      },
      {
        id: "summer-grant",
        name: "Employer Tuition Micro-Bonus",
        category: "Grant",
        annualValue: 1800,
        weeklyHours: 1.0,
        probability: 0.72,
        selected: true,
        note: "Part-time employers offering education stipends."
      }
    ]
  }
};

const CATEGORY_LABELS = {
  Academic: "Credit / Saving",
  Scholarship: "Scholarship",
  Work: "Part-Time Work",
  Grant: "Grant / Stipend"
};

function cloneScenario(scenario) {
  return JSON.parse(JSON.stringify(scenario));
}

// --- optimizer.js ---
// Pure algorithmic core for TuitionPack:
// 1. Exact 0/1 Knapsack Dynamic Programming solver for maximizing expected funding
//    subject to a student's weekly time budget and minimum probability threshold.
// 2. Pareto frontier generator comparing hours/week against expected debt saved.
// 3. Loan amortization & debt-to-income affordability simulator.

function getAnnualSticker(school) {
  return school.tuition + school.housing + school.booksAndMisc;
}

function getLivingSaving(school) {
  if (!school.livingSavings) return 0;
  return school.livingSavings[school.livingOption] || 0;
}

function getAnnualAid(school) {
  return school.needGrant + school.meritGrant;
}

function getSelectedFundingValue(fundingItems, useExpected = false) {
  return fundingItems
    .filter((item) => item.selected)
    .reduce((sum, item) => {
      const weight = useExpected ? item.probability : 1;
      return sum + item.annualValue * weight;
    }, 0);
}

function getSelectedWeeklyHours(fundingItems) {
  return fundingItems
    .filter((item) => item.selected)
    .reduce((sum, item) => sum + Number(item.weeklyHours || 0), 0);
}

function computeSchoolMetrics(school, profile, fundingItems, options = {}) {
  const years = Number(school.years || profile.years || 4);
  const useExpected = Boolean(options.useExpected);
  const extraAnnualFunding =
    options.overrideAnnualFunding !== undefined
      ? options.overrideAnnualFunding
      : getSelectedFundingValue(fundingItems, useExpected);

  const stickerAnnual = getAnnualSticker(school);
  const livingSavingAnnual = getLivingSaving(school);
  const effectiveStickerAnnual = Math.max(0, stickerAnnual - livingSavingAnnual);
  const aidAnnual = getAnnualAid(school);
  const familyAnnual = Number(profile.familyContribution || 0);

  const netAnnualBeforePack = Math.max(0, effectiveStickerAnnual - aidAnnual);
  const annualLoan = Math.max(0, netAnnualBeforePack - familyAnnual - extraAnnualFunding);
  const totalDebt = annualLoan * years;

  const monthlyStandard = calcMonthlyPayment(totalDebt, profile.interestRate, 10);
  const monthlyAggressive = calcMonthlyPayment(totalDebt, profile.interestRate, 5);
  const totalInterestStandard = Math.max(0, monthlyStandard * 120 - totalDebt);

  const monthlyGrossSalary = Math.max(1, Number(profile.expectedSalary || 1) / 12);
  const paymentToIncomePct = (monthlyStandard / monthlyGrossSalary) * 100;
  const debtToSalaryRatio = totalDebt / Math.max(1, Number(profile.expectedSalary || 1));

  // Simple affordability status based on standard 10-year payment vs gross monthly salary.
  let safety = "safe";
  let safetyLabel = "Comfortable (<8% income)";
  if (paymentToIncomePct > 12) {
    safety = "high";
    safetyLabel = "High stress (>12% income)";
  } else if (paymentToIncomePct > 8) {
    safety = "caution";
    safetyLabel = "Manageable (8–12% income)";
  }

  return {
    years,
    stickerAnnual,
    livingSavingAnnual,
    effectiveStickerAnnual,
    aidAnnual,
    familyAnnual,
    packAnnual: extraAnnualFunding,
    netAnnualBeforePack,
    annualLoan,
    totalDebt,
    totalGrants: aidAnnual * years,
    totalPack: extraAnnualFunding * years,
    totalFamily: familyAnnual * years,
    monthlyStandard,
    monthlyAggressive,
    totalInterestStandard,
    totalRepaidStandard: totalDebt + totalInterestStandard,
    paymentToIncomePct,
    debtToSalaryRatio,
    safety,
    safetyLabel
  };
}

// Standard fixed-rate monthly payment formula
function calcMonthlyPayment(principal, annualRatePct, years) {
  if (principal <= 0) return 0;
  const n = Math.round(years * 12);
  const r = Number(annualRatePct) / 100 / 12;
  if (r <= 0) return principal / n;
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

// Yearly remaining balance schedule for SVG amortization curves
function calcBalanceSchedule(principal, annualRatePct, years, monthlyPaymentOverride) {
  const schedule = [{ year: 0, balance: Math.max(0, principal), totalInterest: 0 }];
  if (principal <= 0) {
    for (let y = 1; y <= Math.max(10, years); y++) {
      schedule.push({ year: y, balance: 0, totalInterest: 0 });
    }
    return schedule;
  }

  const r = Number(annualRatePct) / 100 / 12;
  const payment =
    monthlyPaymentOverride !== undefined
      ? monthlyPaymentOverride
      : calcMonthlyPayment(principal, annualRatePct, years);

  let balance = principal;
  let interestAcc = 0;
  const horizon = 10;

  for (let y = 1; y <= horizon; y++) {
    for (let m = 0; m < 12; m++) {
      if (balance <= 0.01) {
        balance = 0;
        break;
      }
      const interest = balance * r;
      interestAcc += interest;
      const principalPaid = Math.max(0, payment - interest);
      balance = Math.max(0, balance - principalPaid);
    }
    schedule.push({ year: y, balance, totalInterest: interestAcc });
  }
  return schedule;
}

// 0/1 Knapsack Dynamic Programming solver (scaled to 0.5-hour discrete units)
// Maximizes risk-adjusted expected funding value without exceeding maxWeeklyHours.
function solveKnapsack(fundingItems, maxWeeklyHours, minProbability = 0) {
  const SCALE = 2; // 0.5 hr increments
  const capacity = Math.max(0, Math.round(Number(maxWeeklyHours) * SCALE));

  const eligible = fundingItems.filter((item) => Number(item.probability) >= Number(minProbability));
  const n = eligible.length;

  // dp[i][w] = max expected annual value using first i items within capacity w
  const dp = Array.from({ length: n + 1 }, () => new Float64Array(capacity + 1));

  for (let i = 1; i <= n; i++) {
    const item = eligible[i - 1];
    const weight = Math.round(Number(item.weeklyHours) * SCALE);
    const value = item.annualValue * item.probability;

    for (let w = 0; w <= capacity; w++) {
      const skip = dp[i - 1][w];
      if (weight <= w) {
        const take = dp[i - 1][w - weight] + value;
        dp[i][w] = take > skip ? take : skip;
      } else {
        dp[i][w] = skip;
      }
    }
  }

  // Backtrack chosen IDs
  const chosenIds = new Set();
  let rem = capacity;
  for (let i = n; i >= 1; i--) {
    if (Math.abs(dp[i][rem] - dp[i - 1][rem]) > 1e-6) {
      const item = eligible[i - 1];
      chosenIds.add(item.id);
      rem -= Math.round(Number(item.weeklyHours) * SCALE);
    }
  }

  const chosenItems = eligible.filter((item) => chosenIds.has(item.id));
  const expectedAnnual = chosenItems.reduce((s, x) => s + x.annualValue * x.probability, 0);
  const faceAnnual = chosenItems.reduce((s, x) => s + x.annualValue, 0);
  const totalHours = chosenItems.reduce((s, x) => s + Number(x.weeklyHours), 0);

  return {
    chosenIds,
    chosenItems,
    eligibleCount: eligible.length,
    expectedAnnual,
    faceAnnual,
    totalHours,
    maxWeeklyHours: Number(maxWeeklyHours),
    minProbability: Number(minProbability)
  };
}

// Compute the Pareto frontier curve from 0 hours up to 24 hours/week
function computeParetoCurve(fundingItems, minProbability = 0, maxCap = 24) {
  const points = [];
  for (let h = 0; h <= maxCap; h += 1) {
    const sol = solveKnapsack(fundingItems, h, minProbability);
    points.push({
      hours: h,
      usedHours: sol.totalHours,
      expectedAnnual: sol.expectedAnnual,
      faceAnnual: sol.faceAnnual,
      count: sol.chosenItems.length
    });
  }
  return points;
}

function formatCurrency(amount, decimals = 0) {
  const num = Number(amount || 0);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals
  }).format(num);
}

function formatCompactCurrency(amount) {
  const num = Number(amount || 0);
  if (Math.abs(num) >= 1000) {
    return `$${(num / 1000).toFixed(num % 1000 === 0 ? 0 : 1)}k`;
  }
  return formatCurrency(num);
}

// --- charts.js ---
// Lightweight, zero-dependency SVG chart renderers for TuitionPack.
// Renders stacked 4-year funding bars, a Pareto frontier curve, and 10-year loan payoff curves.


const SCHOOL_COLORS = ["#2554C7", "#1B5E4A", "#B45309", "#6D28D9", "#0E7490"];

function renderCostBreakdownSVG(schoolsMetrics) {
  if (!schoolsMetrics.length) {
    return `<div class="chart-empty">Add a college to compare four-year cost breakdowns.</div>`;
  }

  const width = 680;
  const rowH = 58;
  const topPad = 18;
  const bottomPad = 38;
  const leftPad = 216;
  const rightPad = 76;
  const height = topPad + bottomPad + schoolsMetrics.length * rowH;
  const chartW = width - leftPad - rightPad;

  const maxTotal = Math.max(
    10000,
    ...schoolsMetrics.map((m) => m.totalGrants + m.totalPack + m.totalFamily + m.totalDebt)
  );

  // Clean axis ticks
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * maxTotal);

  const barsSvg = schoolsMetrics
    .map((m, idx) => {
      const y = topPad + idx * rowH;
      const barY = y + 10;
      const barH = 26;

      const segments = [
        { key: "grants", val: m.totalGrants, color: "#1B5E4A", label: "Grants & Merit" },
        { key: "pack", val: m.totalPack, color: "#2D8A6E", label: "Funding Pack" },
        { key: "family", val: m.totalFamily, color: "#64748B", label: "Family Contribution" },
        { key: "debt", val: m.totalDebt, color: "#2554C7", label: "Loans (Debt)" }
      ];

      let x = leftPad;
      const rects = segments
        .filter((s) => s.val > 0)
        .map((s) => {
          const w = Math.max(2, (s.val / maxTotal) * chartW);
          const rect = `<rect x="${x.toFixed(1)}" y="${barY}" width="${w.toFixed(1)}" height="${barH}" rx="2" fill="${s.color}">
            <title>${escapeXml(m.school.name)}, ${s.label}: ${formatCurrency(s.val)}</title>
          </rect>`;
          x += w;
          return rect;
        })
        .join("");

      const shortName =
        m.school.name.length > 29 ? `${m.school.name.slice(0, 27)}…` : m.school.name;

      return `
        <g>
          <text x="${leftPad - 12}" y="${barY + 11}" text-anchor="end" class="svg-label-strong">${escapeXml(shortName)}</text>
          <text x="${leftPad - 12}" y="${barY + 25}" text-anchor="end" class="svg-label-muted">${m.years}-yr net ${formatCompactCurrency(m.totalDebt)} debt</text>
          <rect x="${leftPad}" y="${barY}" width="${chartW}" height="${barH}" rx="3" fill="#EEF1F5"/>
          ${rects}
          <text x="${(x + 8).toFixed(1)}" y="${barY + 17}" class="svg-mono">${formatCompactCurrency(
            m.totalGrants + m.totalPack + m.totalFamily + m.totalDebt
          )}</text>
        </g>`;
    })
    .join("");

  const gridSvg = ticks
    .map((val) => {
      const gx = leftPad + (val / maxTotal) * chartW;
      return `
        <line x1="${gx.toFixed(1)}" y1="${topPad}" x2="${gx.toFixed(1)}" y2="${height - bottomPad}" stroke="#E5EAF0" stroke-dasharray="${val === 0 ? "" : "3,3"}"/>
        <text x="${gx.toFixed(1)}" y="${height - bottomPad + 18}" text-anchor="middle" class="svg-axis">${formatCompactCurrency(val)}</text>`;
    })
    .join("");

  return `
    <svg viewBox="0 0 ${width} ${height}" class="svg-chart" role="img" aria-label="Four-year cost breakdown by college">
      ${gridSvg}
      ${barsSvg}
    </svg>
    <div class="chart-legend">
      <span><i style="background:#1B5E4A"></i>Grants &amp; merit</span>
      <span><i style="background:#2D8A6E"></i>Knapsack pack</span>
      <span><i style="background:#64748B"></i>Family contribution</span>
      <span><i style="background:#2554C7"></i>Loans (debt)</span>
    </div>
  `;
}

function renderParetoSVG(paretoPoints, activeHours, activeExpected, activeUsedHours) {
  const width = 620;
  const height = 270;
  const pad = { top: 22, right: 24, bottom: 44, left: 66 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const maxX = Math.max(20, ...paretoPoints.map((p) => p.hours));
  const maxY = Math.max(2000, ...paretoPoints.map((p) => p.expectedAnnual), activeExpected) * 1.12;

  const xPos = (h) => pad.left + (h / maxX) * plotW;
  const yPos = (v) => pad.top + plotH - (v / maxY) * plotH;

  const pathD = paretoPoints
    .map((p, i) => `${i === 0 ? "M" : "L"}${xPos(p.hours).toFixed(1)},${yPos(p.expectedAnnual).toFixed(1)}`)
    .join(" ");

  const areaD = `${pathD} L${xPos(maxX).toFixed(1)},${(pad.top + plotH).toFixed(1)} L${pad.left},${(
    pad.top + plotH
  ).toFixed(1)} Z`;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * maxY);
  const xTicks = [0, 4, 8, 12, 16, 20, 24].filter((h) => h <= maxX);

  const gridY = yTicks
    .map(
      (v) => `
      <line x1="${pad.left}" y1="${yPos(v).toFixed(1)}" x2="${width - pad.right}" y2="${yPos(v).toFixed(1)}" stroke="#E5EAF0" stroke-dasharray="${v === 0 ? "" : "3,3"}"/>
      <text x="${pad.left - 10}" y="${(yPos(v) + 4).toFixed(1)}" text-anchor="end" class="svg-axis">${formatCompactCurrency(v)}</text>`
    )
    .join("");

  const gridX = xTicks
    .map(
      (h) => `
      <line x1="${xPos(h).toFixed(1)}" y1="${pad.top}" x2="${xPos(h).toFixed(1)}" y2="${pad.top + plotH}" stroke="#F0F3F7"/>
      <text x="${xPos(h).toFixed(1)}" y="${pad.top + plotH + 18}" text-anchor="middle" class="svg-axis">${h}h</text>`
    )
    .join("");

  const budgetX = xPos(Math.min(maxX, activeHours));
  const usedX = xPos(Math.min(maxX, activeUsedHours));
  const activeY = yPos(activeExpected);

  return `
    <svg viewBox="0 0 ${width} ${height}" class="svg-chart" role="img" aria-label="Pareto frontier of weekly hours vs expected annual funding">
      <defs>
        <linearGradient id="paretoFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1B5E4A" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#1B5E4A" stop-opacity="0.02"/>
        </linearGradient>
      </defs>
      ${gridY}
      ${gridX}
      <path d="${areaD}" fill="url(#paretoFill)"/>
      <path d="${pathD}" fill="none" stroke="#1B5E4A" stroke-width="2.5" stroke-linejoin="round"/>
      <line x1="${budgetX.toFixed(1)}" y1="${pad.top}" x2="${budgetX.toFixed(1)}" y2="${pad.top + plotH}" stroke="#2554C7" stroke-width="1.5" stroke-dasharray="4,4"/>
      <text x="${Math.min(width - 62, budgetX + 6).toFixed(1)}" y="${pad.top + 12}" class="svg-axis-accent">Cap ${activeHours}h/wk</text>
      <circle cx="${usedX.toFixed(1)}" cy="${activeY.toFixed(1)}" r="6" fill="#2554C7" stroke="#FFFFFF" stroke-width="2">
        <title>Your current pack: ${activeUsedHours.toFixed(1)}h/wk → ${formatCurrency(activeExpected)}/yr expected</title>
      </circle>
      <text x="${pad.left + plotW / 2}" y="${height - 8}" text-anchor="middle" class="svg-axis-title">Weekly time budget (hours / week)</text>
      <text x="14" y="${pad.top + plotH / 2}" text-anchor="middle" transform="rotate(-90 14 ${pad.top + plotH / 2})" class="svg-axis-title">Expected $/yr</text>
    </svg>
    <div class="chart-legend">
      <span><i style="background:#1B5E4A"></i>Optimal DP frontier</span>
      <span><i style="background:#2554C7"></i>Your active bundle (${activeUsedHours.toFixed(1)}h/wk, ${formatCurrency(activeExpected)}/yr)</span>
    </div>
  `;
}

function renderAmortizationSVG(schoolsMetrics, interestRate, payoffYears) {
  if (!schoolsMetrics.length) {
    return `<div class="chart-empty">Add a college to simulate 10-year loan payoff curves.</div>`;
  }

  const width = 660;
  const height = 280;
  const pad = { top: 22, right: 24, bottom: 44, left: 68 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const schedules = schoolsMetrics.map((m, idx) => ({
    name: m.school.name,
    color: SCHOOL_COLORS[idx % SCHOOL_COLORS.length],
    points: calcBalanceSchedule(m.totalDebt, interestRate, payoffYears),
    totalDebt: m.totalDebt
  }));

  const maxBalance = Math.max(5000, ...schedules.map((s) => s.totalDebt)) * 1.1;
  const xPos = (year) => pad.left + (year / 10) * plotW;
  const yPos = (bal) => pad.top + plotH - (bal / maxBalance) * plotH;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * maxBalance);
  const gridY = yTicks
    .map(
      (v) => `
      <line x1="${pad.left}" y1="${yPos(v).toFixed(1)}" x2="${width - pad.right}" y2="${yPos(v).toFixed(1)}" stroke="#E5EAF0" stroke-dasharray="${v === 0 ? "" : "3,3"}"/>
      <text x="${pad.left - 10}" y="${(yPos(v) + 4).toFixed(1)}" text-anchor="end" class="svg-axis">${formatCompactCurrency(v)}</text>`
    )
    .join("");

  const gridX = [0, 2, 4, 6, 8, 10]
    .map(
      (y) => `
      <text x="${xPos(y).toFixed(1)}" y="${pad.top + plotH + 18}" text-anchor="middle" class="svg-axis">Yr ${y}</text>`
    )
    .join("");

  const lines = schedules
    .map((s) => {
      const d = s.points
        .map((p, i) => `${i === 0 ? "M" : "L"}${xPos(p.year).toFixed(1)},${yPos(p.balance).toFixed(1)}`)
        .join(" ");
      return `
        <path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="${xPos(0).toFixed(1)}" cy="${yPos(s.totalDebt).toFixed(1)}" r="4" fill="${s.color}">
          <title>${escapeXml(s.name)}: starts at ${formatCurrency(s.totalDebt)}</title>
        </circle>`;
    })
    .join("");

  const legend = schedules
    .map(
      (s) =>
        `<span><i style="background:${s.color}"></i>${escapeXml(s.name)} (${formatCompactCurrency(s.totalDebt)})</span>`
    )
    .join("");

  return `
    <svg viewBox="0 0 ${width} ${height}" class="svg-chart" role="img" aria-label="Remaining loan balance over 10 years">
      ${gridY}
      ${gridX}
      ${lines}
      <text x="${pad.left + plotW / 2}" y="${height - 8}" text-anchor="middle" class="svg-axis-title">Years after graduation (${payoffYears}-year payoff pace at ${interestRate}% APR)</text>
    </svg>
    <div class="chart-legend">${legend}</div>
  `;
}

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// --- api.js ---
// Live GradBuddy Public API Client (https://plan.gradbuddy.io)
// No API key required. Permissive CORS allows direct browser calls.
// Docs: https://uat.gradbuddy.io/developers | OpenAPI: https://plan.gradbuddy.io/openapi.yaml

const GRADBUDDY_BASE_URL = "https://plan.gradbuddy.io";
const GRADBUDDY_PARTNER = "tuitionpack";

const US_STATES = [
  ["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"],
  ["CA", "California"], ["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"],
  ["DC", "District of Columbia"], ["FL", "Florida"], ["GA", "Georgia"], ["HI", "Hawaii"],
  ["ID", "Idaho"], ["IL", "Illinois"], ["IN", "Indiana"], ["IA", "Iowa"],
  ["KS", "Kansas"], ["KY", "Kentucky"], ["LA", "Louisiana"], ["ME", "Maine"],
  ["MD", "Maryland"], ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"],
  ["MS", "Mississippi"], ["MO", "Missouri"], ["MT", "Montana"], ["NE", "Nebraska"],
  ["NV", "Nevada"], ["NH", "New Hampshire"], ["NJ", "New Jersey"], ["NM", "New Mexico"],
  ["NY", "New York"], ["NC", "North Carolina"], ["ND", "North Dakota"], ["OH", "Ohio"],
  ["OK", "Oklahoma"], ["OR", "Oregon"], ["PA", "Pennsylvania"], ["RI", "Rhode Island"],
  ["SC", "South Carolina"], ["SD", "South Dakota"], ["TN", "Tennessee"], ["TX", "Texas"],
  ["UT", "Utah"], ["VT", "Vermont"], ["VA", "Virginia"], ["WA", "Washington"],
  ["WV", "West Virginia"], ["WI", "Wisconsin"], ["WY", "Wyoming"]
];

const collegesCache = new Map();
const majorsCache = new Map();

async function parseError(res) {
  let body = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }
  const msg = body?.error || `HTTP ${res.status}`;
  const closest = Array.isArray(body?.closest) && body.closest.length
    ? ` Closest matches: ${body.closest.slice(0, 3).map((c) => c.name || c).join(", ")}.`
    : "";
  const err = new Error(`${msg}${closest}`);
  err.status = res.status;
  err.details = body;
  return err;
}

async function checkGradBuddyHealth() {
  const res = await fetch(`${GRADBUDDY_BASE_URL}/health`, {
    method: "GET",
    headers: { Accept: "application/json" }
  });
  if (!res.ok) throw await parseError(res);
  return res.json();
}

async function fetchCollegesByState(stateCode) {
  const code = String(stateCode || "MN").toUpperCase();
  if (collegesCache.has(code)) return collegesCache.get(code);

  const res = await fetch(
    `${GRADBUDDY_BASE_URL}/v1/colleges?state=${encodeURIComponent(code)}`,
    { method: "GET", headers: { Accept: "application/json" } }
  );
  if (!res.ok) throw await parseError(res);
  const data = await res.json();
  const sorted = Array.isArray(data)
    ? [...data].sort((a, b) => String(a.name).localeCompare(String(b.name)))
    : [];
  collegesCache.set(code, sorted);
  return sorted;
}

async function fetchCollegeMajors(unitId, degreeType = "bachelors") {
  const key = `${unitId}:${degreeType}`;
  if (majorsCache.has(key)) return majorsCache.get(key);

  const params = new URLSearchParams();
  if (degreeType) params.set("degree_type", degreeType);

  const res = await fetch(
    `${GRADBUDDY_BASE_URL}/v1/colleges/${encodeURIComponent(unitId)}/majors?${params.toString()}`,
    { method: "GET", headers: { Accept: "application/json" } }
  );
  if (!res.ok) throw await parseError(res);
  const data = await res.json();
  const majors = Array.isArray(data?.majors) ? data.majors : [];
  const sorted = [...majors].sort((a, b) => String(a.name).localeCompare(String(b.name)));
  majorsCache.set(key, sorted);
  return sorted;
}

async function runGradBuddyPlan(person, options = {}) {
  const payload = {
    partner: GRADBUDDY_PARTNER,
    fill_defaults: options.fillDefaults !== false,
    person
  };

  const res = await fetch(`${GRADBUDDY_BASE_URL}/v1/plan`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) throw await parseError(res);
  return res.json();
}

// Runs a two-step GradBuddy comparison:
// 1. Baseline plan using GradBuddy's real costs, estimated aid, and major salary.
// 2. Optimized plan preserving GradBuddy's estimated aid AND adding TuitionPack's
//    selected knapsack scholarships/grants + student work contribution.
async function runBaselineAndPackComparison({
  college,
  major,
  degreeType,
  state,
  housing,
  familyIncome,
  parentContribution,
  fundingItems
}) {
  const basePerson = {
    college,
    major,
    degree_type: degreeType,
    state,
    housing,
    family_income: Math.max(0, Number(familyIncome) || 0),
    parent_contribution: Math.max(0, Number(parentContribution) || 0)
  };

  const baseline = await runGradBuddyPlan(basePerson);

  // Separate selected TuitionPack items into recurring scholarships/grants vs student work.
  // Per GradBuddy docs, sending `scholarships` replaces estimated aid, so we copy
  // GradBuddy's estimated aid rows from `baseline.person.scholarships` first.
  const selectedItems = (fundingItems || []).filter((item) => item.selected);
  const workAnnual = Math.round(
    selectedItems
      .filter((i) => i.category === "Work")
      .reduce((sum, i) => sum + i.annualValue * i.probability, 0)
  );

  const packScholarships = selectedItems
    .filter((i) => i.category !== "Work")
    .map((i) => ({
      name: String(i.name).slice(0, 120),
      amount: Math.round(i.annualValue * i.probability),
      is_recurring: true
    }))
    .filter((s) => s.amount > 0);

  if (!packScholarships.length && workAnnual <= 0) {
    return { baseline, packed: null, addedScholarshipTotal: 0, addedWorkAnnual: 0 };
  }

  const existingScholarships = Array.isArray(baseline?.person?.scholarships)
    ? baseline.person.scholarships
    : [];

  // Keep total scholarships <= 20 items per GradBuddy OpenAPI constraint.
  const mergedScholarships = [...existingScholarships, ...packScholarships].slice(0, 20);

  const packedPerson = {
    ...basePerson,
    student_employment_contribution:
      Math.max(0, Number(baseline?.person?.student_employment_contribution || 0)) + workAnnual
  };

  if (packScholarships.length > 0) {
    packedPerson.scholarships = mergedScholarships;
  }

  const packed = await runGradBuddyPlan(packedPerson);

  return {
    baseline,
    packed,
    addedScholarshipTotal: packScholarships.reduce((s, x) => s + x.amount, 0),
    addedWorkAnnual: workAnnual
  };
}

// --- app.js ---




const STORAGE_KEY = "tuitionpack_state_v1";

let state = loadState();
let activeTab = "compare";
let payoffHorizon = 10;
let valueMode = "expected";
let editingSchoolId = null;
let toastTimer = null;
let lastGradBuddyResult = null;
let gbColleges = [];
let gbMajors = [];
let gbInitialized = false;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.profile && Array.isArray(parsed.schools) && Array.isArray(parsed.fundingItems)) {
        return parsed;
      }
    }
  } catch {
    // Fall through to default preset.
  }
  return cloneScenario(PRESET_SCENARIOS["first-gen-stem"]);
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage issues.
  }
}

function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getAllSchoolMetrics() {
  const useExpected = valueMode === "expected";
  return state.schools
    .map((school) => ({
      school,
      ...computeSchoolMetrics(school, state.profile, state.fundingItems, { useExpected })
    }))
    .sort((a, b) => a.totalDebt - b.totalDebt);
}

function renderHero(metrics) {
  document.getElementById("scenarioSubtitle").textContent =
    state.subtitle || "Compare aid offers, optimize your funding mix, and estimate post-graduation debt.";

  const best = metrics[0];
  const worst = metrics[metrics.length - 1];
  const useExpected = valueMode === "expected";
  const packAnnual = getSelectedFundingValue(state.fundingItems, useExpected);
  const usedHours = getSelectedWeeklyHours(state.fundingItems);
  const savingsVsWorst = best && worst ? Math.max(0, worst.totalDebt - best.totalDebt) : 0;

  const kpis = [
    {
      label: "Lowest 4-yr debt",
      value: best ? formatCompactCurrency(best.totalDebt) : "$0",
      note: best ? best.school.name : "No colleges added",
      good: best && best.safety === "safe"
    },
    {
      label: "Monthly payment",
      value: best ? formatCurrency(best.monthlyStandard) : "$0",
      note: best ? `${best.paymentToIncomePct.toFixed(1)}% of gross pay` : "10-yr standard"
    },
    {
      label: "Funding pack / yr",
      value: formatCompactCurrency(packAnnual),
      note: `${usedHours.toFixed(1)} / ${state.profile.maxWeeklyHours}h per week`,
      good: usedHours <= state.profile.maxWeeklyHours
    },
    {
      label: "Saved vs highest",
      value: formatCompactCurrency(savingsVsWorst),
      note: useExpected ? "Risk-adjusted" : "Face value",
      good: savingsVsWorst > 0
    }
  ];

  document.getElementById("heroKpis").innerHTML = kpis
    .map(
      (k) => `
      <div class="kpi ${k.good ? "is-good" : ""}">
        <div class="kpi-label">${escapeHtml(k.label)}</div>
        <div class="kpi-value">${escapeHtml(k.value)}</div>
        <div class="kpi-note">${escapeHtml(k.note)}</div>
      </div>`
    )
    .join("");
}

function syncProfileInputs() {
  document.getElementById("inputFamily").value = state.profile.familyContribution;
  document.getElementById("inputSalary").value = state.profile.expectedSalary;
  document.getElementById("inputRate").value = state.profile.interestRate;
  document.getElementById("inputMaxHours").value = state.profile.maxWeeklyHours;
  document.getElementById("labelMaxHours").textContent = `${state.profile.maxWeeklyHours}h/wk`;
  document.getElementById("knapsackHoursSlider").value = state.profile.maxWeeklyHours;
  document.getElementById("labelKnapsackHours").textContent = `${state.profile.maxWeeklyHours}h/wk`;
  document.getElementById("minProbSlider").value = state.profile.minProbability;
  document.getElementById("labelMinProb").textContent = `${Math.round(state.profile.minProbability * 100)}%`;
  document.getElementById("selectValueMode").value = valueMode;
}

function renderCompare(metrics) {
  document.getElementById("costChartWrap").innerHTML = renderCostBreakdownSVG(metrics);

  const grid = document.getElementById("schoolsGrid");
  if (!metrics.length) {
    grid.innerHTML = `<div class="sheet"><p class="sheet-desc">No colleges yet. Click <strong>+ Add college</strong> above to compare your offers.</p></div>`;
    return;
  }

  grid.innerHTML = metrics
    .map((m, idx) => {
      const isBest = idx === 0;
      const badgeClass =
        m.safety === "safe" ? "badge-safe" : m.safety === "caution" ? "badge-caution" : "badge-high";

      return `
      <article class="school-card ${isBest ? "is-best" : ""}">
        <div class="school-card-top">
          <div>
            <h3 class="school-title">${escapeHtml(m.school.name)}</h3>
            <div class="school-meta">${escapeHtml(m.school.location || "College")} · ${m.school.gradRate || 0}% grad rate</div>
          </div>
          ${isBest ? `<span class="badge badge-best">Lowest debt</span>` : `<span class="badge ${badgeClass}">${m.paymentToIncomePct.toFixed(1)}% pay</span>`}
        </div>

        <div class="school-debt-line">
          <span class="school-meta">Estimated ${m.years}-yr debt</span>
          <span class="amount">${formatCurrency(m.totalDebt)}</span>
        </div>

        <dl class="school-rows">
          <dt>Annual sticker cost</dt><dd>${formatCurrency(m.stickerAnnual)}</dd>
          <dt>Housing adjustment</dt><dd>${m.livingSavingAnnual > 0 ? "−" : ""}${formatCurrency(m.livingSavingAnnual)}</dd>
          <dt>Grants &amp; merit / yr</dt><dd>−${formatCurrency(m.aidAnnual)}</dd>
          <dt>Funding pack / yr</dt><dd>−${formatCurrency(m.packAnnual)}</dd>
          <dt>10-yr monthly loan</dt><dd>${formatCurrency(m.monthlyStandard)}/mo</dd>
          <dt>Debt / salary ratio</dt><dd>${m.debtToSalaryRatio.toFixed(2)}×</dd>
        </dl>

        <div class="school-card-actions">
          <select class="living-select" data-school-id="${escapeHtml(m.school.id)}" aria-label="Housing option for ${escapeHtml(m.school.name)}">
            <option value="dorm" ${m.school.livingOption === "dorm" ? "selected" : ""}>On-campus dorm</option>
            <option value="shared" ${m.school.livingOption === "shared" ? "selected" : ""}>Shared off-campus</option>
            <option value="commuter" ${m.school.livingOption === "commuter" ? "selected" : ""}>Commuter / home</option>
          </select>
          <div>
            <button class="text-link-btn edit-school-btn" data-school-id="${escapeHtml(m.school.id)}">Edit</button>
            <button class="text-link-btn danger delete-school-btn" data-school-id="${escapeHtml(m.school.id)}">Remove</button>
          </div>
        </div>
      </article>`;
    })
    .join("");
}

function renderKnapsack() {
  const maxHours = Number(state.profile.maxWeeklyHours);
  const minProb = Number(state.profile.minProbability);

  const optimal = solveKnapsack(state.fundingItems, maxHours, minProb);
  const pareto = computeParetoCurve(state.fundingItems, minProb, 24);

  const currentExpected = getSelectedFundingValue(state.fundingItems, true);
  const currentHours = getSelectedWeeklyHours(state.fundingItems);

  document.getElementById("paretoChartWrap").innerHTML = renderParetoSVG(
    pareto,
    maxHours,
    currentExpected,
    currentHours
  );

  const overBudget = currentHours > maxHours;
  const gap = optimal.expectedAnnual - currentExpected;

  document.getElementById("solverReadout").innerHTML = `
    <div>Optimal bundle under <strong>${maxHours}h/wk</strong> &amp; <strong>${Math.round(minProb * 100)}%+</strong> odds:</div>
    <div class="big">${formatCurrency(optimal.expectedAnnual)} / yr expected</div>
    <div>Uses <strong>${optimal.totalHours.toFixed(1)}h/wk</strong> across <strong>${optimal.chosenItems.length}</strong> of ${optimal.eligibleCount} eligible options.</div>
    <div style="margin-top:6px;">
      ${
        overBudget
          ? `<span style="color:var(--danger);font-weight:600;">Your manual selection is ${(currentHours - maxHours).toFixed(1)}h over cap.</span>`
          : gap > 25
            ? `Auto-pack can add <strong>+${formatCurrency(gap)}/yr</strong> expected value within your cap.`
            : `<span style="color:var(--accent);font-weight:600;">Your current pack is optimal.</span>`
      }
    </div>
  `;

  const tbody = document.getElementById("fundingTbody");
  tbody.innerHTML = state.fundingItems
    .map((item) => {
      const eligible = item.probability >= minProb;
      const expected = item.annualValue * item.probability;
      const inOptimal = optimal.chosenIds.has(item.id);
      return `
      <tr class="${!eligible ? "is-ineligible" : item.selected ? "is-selected" : ""}">
        <td>
          <input type="checkbox" class="funding-toggle" data-id="${escapeHtml(item.id)}" ${item.selected ? "checked" : ""} aria-label="Include ${escapeHtml(item.name)}" />
        </td>
        <td>
          <strong>${escapeHtml(item.name)}</strong>
          ${inOptimal ? ` <span class="badge badge-best">Optimal</span>` : ""}
          ${item.note ? `<span class="item-note">${escapeHtml(item.note)}</span>` : ""}
        </td>
        <td><span class="badge badge-cat">${escapeHtml(CATEGORY_LABELS[item.category] || item.category)}</span></td>
        <td class="num">${formatCurrency(item.annualValue)}</td>
        <td class="num">${Math.round(item.probability * 100)}%</td>
        <td class="num">${formatCurrency(expected)}</td>
        <td class="num">${Number(item.weeklyHours).toFixed(1)}h</td>
        <td class="num">
          <button class="text-link-btn danger delete-funding-btn" data-id="${escapeHtml(item.id)}" aria-label="Delete ${escapeHtml(item.name)}">Remove</button>
        </td>
      </tr>`;
    })
    .join("");
}

function renderPayoff(metrics) {
  document.getElementById("amortizationChartWrap").innerHTML = renderAmortizationSVG(
    metrics,
    state.profile.interestRate,
    payoffHorizon
  );

  const monthlySalary = Math.max(1, state.profile.expectedSalary / 12);
  document.getElementById("payoffTbody").innerHTML = metrics
    .map((m) => {
      const monthly = calcMonthlyPayment(m.totalDebt, state.profile.interestRate, payoffHorizon);
      const totalInterest = Math.max(0, monthly * payoffHorizon * 12 - m.totalDebt);
      const pct = (monthly / monthlySalary) * 100;
      const statusClass = pct > 12 ? "badge-high" : pct > 8 ? "badge-caution" : "badge-safe";
      const statusText = pct > 12 ? "High stress" : pct > 8 ? "Manageable" : "Comfortable";
      return `
      <tr>
        <td><strong>${escapeHtml(m.school.name)}</strong></td>
        <td class="num">${formatCurrency(m.totalDebt)}</td>
        <td class="num">${formatCurrency(monthly)}/mo</td>
        <td class="num">${formatCurrency(totalInterest)}</td>
        <td class="num">${pct.toFixed(1)}%</td>
        <td><span class="badge ${statusClass}">${statusText}</span></td>
      </tr>`;
    })
    .join("");
}

function renderReport(metrics) {
  const best = metrics[0];
  const chosen = state.fundingItems.filter((i) => i.selected);
  const packAnnualExpected = getSelectedFundingValue(state.fundingItems, true);
  const usedHours = getSelectedWeeklyHours(state.fundingItems);

  document.getElementById("reportContent").innerHTML = `
    <div class="report-brand-row">
      <img src="./logo.png" alt="" width="28" height="28" />
      <strong>TuitionPack Decision Summary</strong>
    </div>
    <div class="report-callout">
      <strong>Recommended lowest-debt option:</strong>
      ${
        best
          ? `${escapeHtml(best.school.name)} with an estimated <strong>${formatCurrency(best.totalDebt)}</strong> total debt (${formatCurrency(best.monthlyStandard)}/mo on a 10-year plan at ${state.profile.interestRate}% APR, ${best.paymentToIncomePct.toFixed(1)}% of expected gross pay).`
          : "Add at least one college to generate a recommendation."
      }
    </div>
    <div>
      <h3>Key assumptions</h3>
      <ul class="report-list">
        <li>Family contribution: <strong>${formatCurrency(state.profile.familyContribution)} / yr</strong></li>
        <li>Expected starting salary: <strong>${formatCurrency(state.profile.expectedSalary)} / yr</strong></li>
        <li>Weekly time cap: <strong>${state.profile.maxWeeklyHours} hrs/week</strong> (current bundle uses <strong>${usedHours.toFixed(1)} hrs/week</strong>)</li>
        <li>Active funding pack expected value: <strong>${formatCurrency(packAnnualExpected)} / yr</strong> across ${chosen.length} options</li>
      </ul>
    </div>
    <div>
      <h3>College comparison</h3>
      <ul class="report-list">
        ${metrics
          .map(
            (m) =>
              `<li><strong>${escapeHtml(m.school.name)}</strong> (${escapeHtml(m.school.livingOption)}): ${formatCurrency(m.totalDebt)} debt, ${formatCurrency(m.monthlyStandard)}/mo, ${formatCurrency(m.totalInterestStandard)} 10-yr interest</li>`
          )
          .join("")}
      </ul>
    </div>
    <div>
      <h3>Selected funding bundle</h3>
      <ul class="report-list">
        ${
          chosen.length
            ? chosen
                .map(
                  (i) =>
                    `<li>${escapeHtml(i.name)}: ${formatCurrency(i.annualValue)}/yr (${Math.round(i.probability * 100)}% odds, ${Number(i.weeklyHours).toFixed(1)}h/wk)</li>`
                )
                .join("")
            : "<li>No funding options selected yet.</li>"
        }
      </ul>
    </div>
    <p class="small-prose"><em>Generated locally by TuitionPack (Cosmo Hacks 2026, Middle/High School Division). Figures are estimates for educational planning.</em></p>
  `;
}

function renderAll() {
  const metrics = getAllSchoolMetrics();
  syncProfileInputs();
  renderHero(metrics);
  renderCompare(metrics);
  renderKnapsack();
  renderPayoff(metrics);
  renderReport(metrics);
}

function switchTab(tabId) {
  activeTab = tabId;
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const isAct = btn.dataset.tab === tabId;
    btn.classList.toggle("active", isAct);
    btn.setAttribute("aria-selected", String(isAct));
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    const isAct = panel.id === `panel-${tabId}`;
    panel.classList.toggle("active", isAct);
    panel.hidden = !isAct;
  });
}

function openSchoolDialog(school = null) {
  editingSchoolId = school ? school.id : null;
  document.getElementById("schoolDialogTitle").textContent = school ? "Edit college offer" : "Add college offer";
  document.getElementById("sfName").value = school ? school.name : "";
  document.getElementById("sfLocation").value = school ? school.location || "" : "In-state public";
  document.getElementById("sfTuition").value = school ? school.tuition : 14000;
  document.getElementById("sfHousing").value = school ? school.housing : 12000;
  document.getElementById("sfBooks").value = school ? school.booksAndMisc : 2200;
  document.getElementById("sfNeed").value = school ? school.needGrant : 5000;
  document.getElementById("sfMerit").value = school ? school.meritGrant : 2500;
  document.getElementById("sfYears").value = school ? school.years : 4;
  document.getElementById("sfCommuter").value = school ? school.livingSavings?.commuter || 0 : 7500;
  document.getElementById("sfGrad").value = school ? school.gradRate || 80 : 80;
  document.getElementById("schoolDialog").showModal();
}

function bindEvents() {
  // Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("brandLink").addEventListener("click", (e) => {
    e.preventDefault();
    switchTab("compare");
  });

  // Preset selector
  document.getElementById("presetSelect").addEventListener("change", (e) => {
    const preset = PRESET_SCENARIOS[e.target.value];
    if (!preset) return;
    state = cloneScenario(preset);
    saveState();
    renderAll();
    showToast(`Loaded "${preset.name}" preset`);
  });

  // Print report
  document.getElementById("exportPrintBtn").addEventListener("click", () => {
    switchTab("report");
    setTimeout(() => window.print(), 80);
  });

  // Shared profile inputs
  const updateProfile = (key, value) => {
    state.profile[key] = value;
    saveState();
    renderAll();
  };

  document.getElementById("inputFamily").addEventListener("input", (e) => updateProfile("familyContribution", Math.max(0, Number(e.target.value) || 0)));
  document.getElementById("inputSalary").addEventListener("input", (e) => updateProfile("expectedSalary", Math.max(1000, Number(e.target.value) || 0)));
  document.getElementById("inputRate").addEventListener("input", (e) => updateProfile("interestRate", Math.max(0, Math.min(25, Number(e.target.value) || 0))));
  document.getElementById("inputMaxHours").addEventListener("input", (e) => updateProfile("maxWeeklyHours", Number(e.target.value)));
  document.getElementById("knapsackHoursSlider").addEventListener("input", (e) => updateProfile("maxWeeklyHours", Number(e.target.value)));
  document.getElementById("minProbSlider").addEventListener("input", (e) => updateProfile("minProbability", Number(e.target.value)));
  document.getElementById("selectValueMode").addEventListener("change", (e) => {
    valueMode = e.target.value;
    renderAll();
  });

  // Auto-pack button
  document.getElementById("autoPackBtn").addEventListener("click", () => {
    const sol = solveKnapsack(state.fundingItems, state.profile.maxWeeklyHours, state.profile.minProbability);
    state.fundingItems.forEach((item) => {
      item.selected = sol.chosenIds.has(item.id);
    });
    saveState();
    renderAll();
    showToast(`Packed ${sol.chosenItems.length} optimal options (${formatCurrency(sol.expectedAnnual)}/yr expected)`);
  });

  // Delegated school card actions
  document.getElementById("schoolsGrid").addEventListener("change", (e) => {
    if (e.target.classList.contains("living-select")) {
      const school = state.schools.find((s) => s.id === e.target.dataset.schoolId);
      if (school) {
        school.livingOption = e.target.value;
        saveState();
        renderAll();
      }
    }
  });

  document.getElementById("schoolsGrid").addEventListener("click", (e) => {
    const editBtn = e.target.closest(".edit-school-btn");
    if (editBtn) {
      const school = state.schools.find((s) => s.id === editBtn.dataset.schoolId);
      if (school) openSchoolDialog(school);
      return;
    }
    const delBtn = e.target.closest(".delete-school-btn");
    if (delBtn) {
      state.schools = state.schools.filter((s) => s.id !== delBtn.dataset.schoolId);
      saveState();
      renderAll();
      showToast("College removed");
    }
  });

  // Delegated funding table actions
  document.getElementById("fundingTbody").addEventListener("change", (e) => {
    if (e.target.classList.contains("funding-toggle")) {
      const item = state.fundingItems.find((i) => i.id === e.target.dataset.id);
      if (item) {
        item.selected = e.target.checked;
        saveState();
        renderAll();
      }
    }
  });

  document.getElementById("fundingTbody").addEventListener("click", (e) => {
    const delBtn = e.target.closest(".delete-funding-btn");
    if (delBtn) {
      state.fundingItems = state.fundingItems.filter((i) => i.id !== delBtn.dataset.id);
      saveState();
      renderAll();
      showToast("Funding option removed");
    }
  });

  // Payoff horizon segmented control
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      payoffHorizon = Number(btn.dataset.horizon);
      document.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderPayoff(getAllSchoolMetrics());
    });
  });

  // School modal
  const schoolDialog = document.getElementById("schoolDialog");
  document.getElementById("addSchoolBtn").addEventListener("click", () => openSchoolDialog(null));
  document.getElementById("closeSchoolDialog").addEventListener("click", () => schoolDialog.close());
  document.getElementById("cancelSchoolBtn").addEventListener("click", () => schoolDialog.close());

  document.getElementById("schoolForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const commuter = Math.max(0, Number(document.getElementById("sfCommuter").value) || 0);
    const payload = {
      id: editingSchoolId || `school-${Date.now()}`,
      name: document.getElementById("sfName").value.trim(),
      location: document.getElementById("sfLocation").value.trim() || "College",
      tuition: Math.max(0, Number(document.getElementById("sfTuition").value) || 0),
      housing: Math.max(0, Number(document.getElementById("sfHousing").value) || 0),
      booksAndMisc: Math.max(0, Number(document.getElementById("sfBooks").value) || 0),
      needGrant: Math.max(0, Number(document.getElementById("sfNeed").value) || 0),
      meritGrant: Math.max(0, Number(document.getElementById("sfMerit").value) || 0),
      years: Math.max(1, Math.min(6, Number(document.getElementById("sfYears").value) || 4)),
      workStudyCap: 3000,
      livingOption: "dorm",
      livingSavings: { dorm: 0, shared: Math.round(commuter * 0.35), commuter },
      gradRate: Math.max(0, Math.min(100, Number(document.getElementById("sfGrad").value) || 0))
    };

    if (editingSchoolId) {
      const idx = state.schools.findIndex((s) => s.id === editingSchoolId);
      if (idx !== -1) {
        payload.livingOption = state.schools[idx].livingOption;
        state.schools[idx] = payload;
      }
      showToast(`Updated ${payload.name}`);
    } else {
      state.schools.push(payload);
      showToast(`Added ${payload.name}`);
    }
    saveState();
    schoolDialog.close();
    renderAll();
  });

  // Funding modal
  const fundingDialog = document.getElementById("fundingDialog");
  document.getElementById("addFundingBtn").addEventListener("click", () => {
    document.getElementById("fundingForm").reset();
    document.getElementById("ffProb").value = 70;
    document.getElementById("ffHours").value = 1;
    fundingDialog.showModal();
  });
  document.getElementById("closeFundingDialog").addEventListener("click", () => fundingDialog.close());
  document.getElementById("cancelFundingBtn").addEventListener("click", () => fundingDialog.close());

  document.getElementById("fundingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const item = {
      id: `fund-${Date.now()}`,
      name: document.getElementById("ffName").value.trim(),
      category: document.getElementById("ffCategory").value,
      annualValue: Math.max(0, Number(document.getElementById("ffValue").value) || 0),
      weeklyHours: Math.max(0, Number(document.getElementById("ffHours").value) || 0),
      probability: Math.max(0.05, Math.min(1, (Number(document.getElementById("ffProb").value) || 70) / 100)),
      selected: false,
      note: document.getElementById("ffNote").value.trim()
    };
    state.fundingItems.push(item);
    saveState();
    fundingDialog.close();
    renderAll();
    showToast(`Added "${item.name}" to pool`);
  });

  // JSON Export / Import
  document.getElementById("exportJsonBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "tuitionpack-plan.json";
    a.click();
    URL.revokeObjectURL(a.href);
    showToast("Exported tuitionpack-plan.json");
  });

  document.getElementById("importJsonInput").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed.profile || !Array.isArray(parsed.schools) || !Array.isArray(parsed.fundingItems)) {
        throw new Error("Invalid file format");
      }
      state = parsed;
      saveState();
      renderAll();
      showToast("Imported saved plan");
    } catch {
      showToast("Could not import JSON file");
    }
    e.target.value = "";
  });

  // GradBuddy quick jump from Compare tab
  const openGbBtn = document.getElementById("openGradBuddyBtn");
  if (openGbBtn) {
    openGbBtn.addEventListener("click", () => {
      switchTab("report");
      initGradBuddyPanel();
    });
  }

  // GradBuddy live API panel events
  initGradBuddyListeners();
}

function setApiStatus(type, message) {
  const status = document.getElementById("apiStatus");
  if (!status) return;
  if (!message) {
    status.className = "api-status";
    status.textContent = "";
    return;
  }
  status.className = `api-status show ${type}`;
  status.textContent = message;
}

async function initGradBuddyPanel() {
  if (gbInitialized) return;
  gbInitialized = true;

  const stateSelect = document.getElementById("gbState");
  stateSelect.innerHTML = US_STATES.map(
    ([code, name]) => `<option value="${code}" ${code === "MN" ? "selected" : ""}>${name} (${code})</option>`
  ).join("");

  const badge = document.getElementById("gbHealthBadge");
  try {
    const health = await checkGradBuddyHealth();
    if (health?.ok && health?.data === "ready") {
      badge.className = "badge badge-safe";
      badge.textContent = `Live: ${health.engine || "ready"} (${health.version || "v1"})`;
    } else {
      badge.className = "badge badge-caution";
      badge.textContent = "Data loading";
    }
  } catch (err) {
    badge.className = "badge badge-high";
    badge.textContent = "Offline fallback";
    setApiStatus("err", `Could not reach plan.gradbuddy.io (${err.message}). Local TuitionPack tabs still work offline.`);
    return;
  }

  await loadGbCollegesForState(stateSelect.value);
}

async function loadGbCollegesForState(stateCode) {
  const collegeSelect = document.getElementById("gbCollege");
  const majorSelect = document.getElementById("gbMajor");
  collegeSelect.innerHTML = `<option value="">Loading ${escapeHtml(stateCode)} colleges...</option>`;
  majorSelect.innerHTML = `<option value="">Waiting for college selection</option>`;
  collegeSelect.disabled = true;
  majorSelect.disabled = true;

  try {
    gbColleges = await fetchCollegesByState(stateCode);
    if (!gbColleges.length) {
      collegeSelect.innerHTML = `<option value="">No colleges found for ${escapeHtml(stateCode)}</option>`;
      return;
    }
    collegeSelect.innerHTML = gbColleges
      .map(
        (c) =>
          `<option value="${escapeHtml(c.unit_id)}">${escapeHtml(c.name)} (${escapeHtml(c.sector || "school")}, ${escapeHtml(c.city || "")})</option>`
      )
      .join("");
    collegeSelect.disabled = false;

    // Default to University of Minnesota-Twin Cities when MN is loaded for an instant recognizable demo.
    const umn = gbColleges.find((c) => String(c.unit_id) === "174066");
    if (umn) collegeSelect.value = "174066";

    await loadGbMajorsForCollege(collegeSelect.value);
  } catch (err) {
    collegeSelect.innerHTML = `<option value="">Failed to load colleges</option>`;
    setApiStatus("err", `Could not load colleges: ${err.message}`);
  }
}

async function loadGbMajorsForCollege(unitId) {
  const majorSelect = document.getElementById("gbMajor");
  const degreeType = document.getElementById("gbDegree").value;
  const housingSelect = document.getElementById("gbHousing");
  if (!unitId) return;

  const college = gbColleges.find((c) => String(c.unit_id) === String(unitId));
  if (college?.default_housing) {
    housingSelect.value = college.default_housing;
  }

  // Ensure selected degree is supported by this college
  const allowedDegrees = Array.isArray(college?.degrees) ? college.degrees : ["bachelors"];
  const degreeSelect = document.getElementById("gbDegree");
  const effectiveDegree = allowedDegrees.includes(degreeType) ? degreeType : allowedDegrees[0];
  degreeSelect.value = effectiveDegree;

  majorSelect.innerHTML = `<option value="">Loading majors...</option>`;
  majorSelect.disabled = true;

  try {
    gbMajors = await fetchCollegeMajors(unitId, effectiveDegree);
    if (!gbMajors.length) {
      majorSelect.innerHTML = `<option value="">No majors returned for ${escapeHtml(effectiveDegree)}</option>`;
      return;
    }
    majorSelect.innerHTML = gbMajors
      .map((m) => {
        const payLabel = m.pay?.amount ? ` (${formatCompactCurrency(m.pay.amount)}/yr est. start)` : "";
        return `<option value="${escapeHtml(m.name)}">${escapeHtml(m.name)}${payLabel}</option>`;
      })
      .join("");
    majorSelect.disabled = false;

    const preferred = gbMajors.find((m) => /computer|economics|engineering/i.test(m.name));
    if (preferred) majorSelect.value = preferred.name;
  } catch (err) {
    majorSelect.innerHTML = `<option value="">Majors unavailable</option>`;
    setApiStatus("err", `Could not load majors: ${err.message}`);
  }
}

function renderGradBuddyResults(data) {
  const wrap = document.getElementById("gbResultWrap");
  if (!data || !data.baseline) {
    wrap.innerHTML = "";
    return;
  }

  const base = data.baseline;
  const pack = data.packed;
  const baseBorrowed = Number(base.headline?.total_borrowed ?? base.result?.total_borrowed ?? 0);
  const baseRepaid = Number(base.headline?.breakdown?.repaid ?? base.result?.total_cost ?? 0);
  const baseMonthly = Number(base.headline?.monthly_payment ?? 0);
  const baseMonths = Number(base.headline?.repayment_months ?? 0);

  let packCardHtml = "";
  let savingsBarHtml = "";
  const activePlanForLink = pack || base;

  if (pack) {
    const packBorrowed = Number(pack.headline?.total_borrowed ?? pack.result?.total_borrowed ?? 0);
    const packRepaid = Number(pack.headline?.breakdown?.repaid ?? pack.result?.total_cost ?? 0);
    const packMonthly = Number(pack.headline?.monthly_payment ?? 0);
    const packMonths = Number(pack.headline?.repayment_months ?? 0);
    const borrowedSaved = Math.max(0, baseBorrowed - packBorrowed);
    const totalCostSaved = Math.max(0, baseRepaid - packRepaid);

    packCardHtml = `
      <div class="gb-plan-card is-optimal">
        <h3>With TuitionPack bundle</h3>
        <div class="gb-big-num">${formatCurrency(packBorrowed)}</div>
        <ul class="gb-meta-list">
          <li>Total repaid: <strong>${formatCurrency(packRepaid)}</strong></li>
          <li>Monthly pay: <strong>${formatCurrency(packMonthly)}/mo</strong></li>
          <li>Payoff length: <strong>${packMonths} mo</strong></li>
        </ul>
      </div>`;

    savingsBarHtml = `
      <div class="gb-savings-bar">
        Adding your TuitionPack bundle (+${formatCurrency(data.addedScholarshipTotal)}/yr scholarships/credits and +${formatCurrency(data.addedWorkAnnual)}/yr work) cuts borrowing by <strong>${formatCurrency(borrowedSaved)}</strong> and total loan repayment by <strong>${formatCurrency(totalCostSaved)}</strong> according to GradBuddy's HiGHS solver.
      </div>`;
  }

  const shareUrl = activePlanForLink?.link?.url || "";
  const titleText = activePlanForLink?.explanation?.title || "";

  wrap.innerHTML = `
    <div class="gb-compare">
      <div class="gb-plan-card">
        <h3>GradBuddy baseline</h3>
        <div class="gb-big-num">${formatCurrency(baseBorrowed)}</div>
        <ul class="gb-meta-list">
          <li>Total repaid: <strong>${formatCurrency(baseRepaid)}</strong></li>
          <li>Monthly pay: <strong>${formatCurrency(baseMonthly)}/mo</strong></li>
          <li>Payoff length: <strong>${baseMonths} mo</strong></li>
        </ul>
      </div>
      ${packCardHtml}
    </div>
    ${savingsBarHtml}
    ${titleText ? `<p class="small-prose" style="margin:0;"><strong>Optimizer takeaway:</strong> ${escapeHtml(titleText)}</p>` : ""}
    <div class="gb-share-row">
      <span class="school-meta">${escapeHtml(base.context?.college_name || "")} · ${escapeHtml(base.person?.major || document.getElementById("gbMajor").value)}</span>
      ${shareUrl ? `<a class="gb-share-link" href="${escapeHtml(shareUrl)}" target="_blank" rel="noopener">Open signed GradBuddy plan</a>` : ""}
    </div>
  `;
}

function initGradBuddyListeners() {
  document.getElementById("gbState").addEventListener("change", (e) => {
    loadGbCollegesForState(e.target.value);
  });
  document.getElementById("gbCollege").addEventListener("change", (e) => {
    loadGbMajorsForCollege(e.target.value);
  });
  document.getElementById("gbDegree").addEventListener("change", () => {
    const unitId = document.getElementById("gbCollege").value;
    if (unitId) loadGbMajorsForCollege(unitId);
  });

  // Lazy-init when user clicks the GradBuddy & Report tab
  document.querySelector('[data-tab="report"]').addEventListener("click", () => {
    initGradBuddyPanel();
  });

  document.getElementById("gbRunBtn").addEventListener("click", async () => {
    const unitId = document.getElementById("gbCollege").value;
    const major = document.getElementById("gbMajor").value;
    if (!unitId || !major) {
      setApiStatus("err", "Select a state, college, and major before running the optimizer.");
      return;
    }

    const btn = document.getElementById("gbRunBtn");
    const importBtn = document.getElementById("gbImportBtn");
    btn.disabled = true;
    btn.textContent = "Solving...";
    setApiStatus("ok", "Running live GradBuddy baseline and TuitionPack-optimized plans...");

    try {
      const result = await runBaselineAndPackComparison({
        college: Number(unitId) || unitId,
        major,
        degreeType: document.getElementById("gbDegree").value,
        state: document.getElementById("gbState").value,
        housing: document.getElementById("gbHousing").value,
        familyIncome: Number(document.getElementById("gbIncome").value) || 0,
        parentContribution: state.profile.familyContribution,
        fundingItems: state.fundingItems
      });

      lastGradBuddyResult = result;
      importBtn.disabled = false;
      renderGradBuddyResults(result);
      setApiStatus("ok", "Live GradBuddy plans solved successfully.");
    } catch (err) {
      setApiStatus("err", `GradBuddy API error: ${err.message}`);
    } finally {
      btn.disabled = false;
      btn.textContent = "Run live GradBuddy plan";
    }
  });

  document.getElementById("gbImportBtn").addEventListener("click", () => {
    const base = lastGradBuddyResult?.baseline;
    if (!base) return;

    const p = base.person || {};
    const ctx = base.context || {};
    const estimatedAid = Array.isArray(p.scholarships)
      ? p.scholarships.reduce((sum, s) => sum + Number(s.amount || 0), 0)
      : 0;
    const tuition = Math.round(Number(p.tuition || 14000));
    const housing = Math.round(Number(p.room_and_board || 12000));
    const books = Math.round(Number(p.other_expenses || 2400));
    const years = Math.max(1, Math.min(6, Number(p.graduation_time || base.headline?.college_years || 4)));

    const newSchool = {
      id: `gb-${ctx.college_id || Date.now()}`,
      name: ctx.college_name || "GradBuddy School",
      location: `${ctx.state || ""} via GradBuddy API`.trim(),
      years,
      tuition,
      housing,
      booksAndMisc: books,
      needGrant: Math.round(estimatedAid),
      meritGrant: 0,
      workStudyCap: Math.round(Number(p.student_employment_contribution || 3000)),
      livingOption:
        ctx.housing === "off_campus_with_family"
          ? "commuter"
          : ctx.housing === "off_campus_not_with_family"
            ? "shared"
            : "dorm",
      livingSavings: {
        dorm: 0,
        shared: ctx.housing === "off_campus_not_with_family" ? 0 : Math.round(housing * 0.2),
        commuter: ctx.housing === "off_campus_with_family" ? 0 : Math.round(housing * 0.72)
      },
      gradRate: 82
    };

    if (p.starting_income && p.starting_income > 0) {
      state.profile.expectedSalary = Math.round(Number(p.starting_income));
    }

    const existingIdx = state.schools.findIndex((s) => s.id === newSchool.id);
    if (existingIdx !== -1) {
      state.schools[existingIdx] = newSchool;
    } else {
      state.schools.push(newSchool);
    }

    saveState();
    renderAll();
    switchTab("compare");
    showToast(`Imported ${newSchool.name} from GradBuddy`);
  });
}

// Init
bindEvents();
renderAll();

})();
