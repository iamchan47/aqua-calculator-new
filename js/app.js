// js/app.js

document.addEventListener("DOMContentLoaded", () => {
  // --- UI Elements Reference ---
  const elSidebar = document.getElementById("sidebar");
  const elMobileMenuBtn = document.getElementById("mobile-menu-btn");
  const elSidebarCloseBtn = document.getElementById("sidebar-close-btn");
  const elNavItems = document.querySelectorAll(".nav-item");
  const elPageTitle = document.getElementById("page-title");
  
  // Theme & DB Actions
  const elThemeToggleBtn = document.getElementById("theme-toggle-btn");
  const elBtnBackup = document.getElementById("btn-backup");
  const elBtnRestoreTrigger = document.getElementById("btn-restore-trigger");
  const elInputRestore = document.getElementById("input-restore");
  const elBtnResetDb = document.getElementById("btn-reset-db");

  // Global Header Stats
  const elHdrCostPerBottle = document.getElementById("hdr-cost-per-bottle");
  const elHdrSellingPrice = document.getElementById("hdr-selling-price");
  const elHdrNetMargin = document.getElementById("hdr-net-margin");
  const elCurrentDateBadge = document.getElementById("current-date-badge");

  // Analytics Overview KPIs
  const elKpiCostBottle = document.getElementById("kpi-cost-bottle");
  const elKpiSellingPrice = document.getElementById("kpi-selling-price");
  const elKpiProfitBottle = document.getElementById("kpi-profit-bottle");
  const elKpiDailyProfit = document.getElementById("kpi-daily-profit");
  const elKpiDailySalesQty = document.getElementById("kpi-daily-sales-qty");
  const elKpiMonthlyRevenue = document.getElementById("kpi-monthly-revenue");
  const elKpiMonthlyVolume = document.getElementById("kpi-monthly-volume");
  const elKpiMonthlyProfit = document.getElementById("kpi-monthly-profit");
  const elKpiAnnualProfit = document.getElementById("kpi-annual-profit");
  const elAnalyticsInsightsList = document.getElementById("analytics-insights-list");

  // Cost Calculator Elements
  const elBtnAddCost = document.getElementById("btn-add-cost");
  const elTbodyCosts = document.getElementById("tbody-costs");
  const elCostCalcTotal = document.getElementById("cost-calc-total");
  const elCostCalcTopFive = document.getElementById("cost-calc-top-five");
  const elModalAddCost = document.getElementById("modal-add-cost");
  const elModalAddCostClose = document.getElementById("modal-add-cost-close");
  const elFormAddCost = document.getElementById("form-add-cost");

  // Market Tracker Elements
  const elBtnAddCompetitor = document.getElementById("btn-add-competitor");
  const elTbodyCompetitors = document.getElementById("tbody-competitors");
  const elCompetitorPriceTypeSelect = document.getElementById("competitor-price-type-select");
  const elMarketKpiAvg = document.getElementById("market-kpi-avg");
  const elMarketKpiHigh = document.getElementById("market-kpi-high");
  const elMarketKpiLow = document.getElementById("market-kpi-low");
  const elMarketKpiMedian = document.getElementById("market-kpi-median");
  const elMarketKpiGap = document.getElementById("market-kpi-gap");
  const elMarketKpiGapCard = document.getElementById("market-kpi-gap-card");
  const elMarketPositionBadge = document.getElementById("market-position-badge");
  const elModalAddCompetitor = document.getElementById("modal-add-competitor");
  const elModalAddCompClose = document.getElementById("modal-add-comp-close");
  const elFormAddCompetitor = document.getElementById("form-add-competitor");

  // Price Engine Elements
  const elEngineCostPerBottle = document.getElementById("engine-cost-per-bottle");
  const elEngineTargetMargin = document.getElementById("engine-target-margin");
  const elEngineTargetMarginVal = document.getElementById("engine-target-margin-val");
  const elEngineAvgMarketDist = document.getElementById("engine-avg-market-dist");
  const elPriceCompScore = document.getElementById("price-comp-score");
  const elPriceCompScoreFill = document.getElementById("price-comp-score-fill");
  const elPriceCompDesc = document.getElementById("price-comp-desc");
  const elRecPriceBreakeven = document.getElementById("rec-price-breakeven");
  const elRecPriceMin = document.getElementById("rec-price-min");
  const elRecPriceRecommended = document.getElementById("rec-price-recommended");
  const elRecPricePremium = document.getElementById("rec-price-premium");
  const elRecPriceStatusDesc = document.getElementById("rec-price-status-desc");

  // Profitability Calc Elements
  const elProfCostPerBottle = document.getElementById("prof-cost-per-bottle");
  const elProfDistPrice = document.getElementById("prof-dist-price");
  const elProfRetailPrice = document.getElementById("prof-retail-price");
  const elProfMrp = document.getElementById("prof-mrp");
  const elProfOutProfit = document.getElementById("prof-out-profit");
  const elProfOutMargin = document.getElementById("prof-out-margin");
  const elProfSpeedometerNeedle = document.getElementById("prof-speedometer-needle");
  const elProfSpeedometerStatus = document.getElementById("prof-speedometer-status");
  const elSplitSegCost = document.getElementById("split-seg-cost");
  const elSplitSegProfit = document.getElementById("split-seg-profit");
  const elSplitSegDist = document.getElementById("split-seg-dist");
  const elSplitSegRetail = document.getElementById("split-seg-retail");
  const elLegendValCost = document.getElementById("legend-val-cost");
  const elLegendValProfit = document.getElementById("legend-val-profit");
  const elLegendValDist = document.getElementById("legend-val-dist");
  const elLegendValRetail = document.getElementById("legend-val-retail");

  // Forecast Elements
  const elForecastDailyCapacity = document.getElementById("forecast-daily-capacity");
  const elForecastDailySales = document.getElementById("forecast-daily-sales");
  const elForecastWorkingDays = document.getElementById("forecast-working-days");
  const elForecastSellingPrice = document.getElementById("forecast-selling-price");
  const elForecastOutMonthlyVol = document.getElementById("forecast-out-monthly-vol");
  const elForecastOutMonthlyRev = document.getElementById("forecast-out-monthly-rev");
  const elForecastOutMonthlyCost = document.getElementById("forecast-out-monthly-cost");
  const elForecastOutMonthlyProfit = document.getElementById("forecast-out-monthly-profit");
  const elForecastOutAnnualVol = document.getElementById("forecast-out-annual-vol");
  const elForecastOutAnnualRev = document.getElementById("forecast-out-annual-rev");
  const elForecastOutAnnualProfit = document.getElementById("forecast-out-annual-profit");
  const elForecastTimeRangeSelect = document.getElementById("forecast-time-range-select");

  // Raw Material Elements
  const elBtnAddTrend = document.getElementById("btn-add-trend");
  const elTbodyTrends = document.getElementById("tbody-trends");
  const elModalAddTrend = document.getElementById("modal-add-trend");
  const elModalAddTrendClose = document.getElementById("modal-add-trend-close");
  const elFormAddTrend = document.getElementById("form-add-trend");

  // What-If Simulator Elements
  const elBtnResetWhatif = document.getElementById("btn-reset-whatif");
  const elWhatifPet = document.getElementById("whatif-pet");
  const elWhatifTransport = document.getElementById("whatif-transport");
  const elWhatifLabour = document.getElementById("whatif-labour");
  const elWhatifPrice = document.getElementById("whatif-price");
  const elWhatifProd = document.getElementById("whatif-prod");
  const elWhatifSales = document.getElementById("whatif-sales");
  
  const elWhatifPetVal = document.getElementById("whatif-pet-val");
  const elWhatifTransportVal = document.getElementById("whatif-transport-val");
  const elWhatifLabourVal = document.getElementById("whatif-labour-val");
  const elWhatifPriceVal = document.getElementById("whatif-price-val");
  const elWhatifProdVal = document.getElementById("whatif-prod-val");
  const elWhatifSalesVal = document.getElementById("whatif-sales-val");

  const elWhatifCurCost = document.getElementById("whatif-cur-cost");
  const elWhatifCurRev = document.getElementById("whatif-cur-rev");
  const elWhatifCurProfit = document.getElementById("whatif-cur-profit");
  const elWhatifCurMargin = document.getElementById("whatif-cur-margin");
  
  const elWhatifSimCost = document.getElementById("whatif-sim-cost");
  const elWhatifSimRev = document.getElementById("whatif-sim-rev");
  const elWhatifSimProfit = document.getElementById("whatif-sim-profit");
  const elWhatifSimMargin = document.getElementById("whatif-sim-margin");

  const elWhatifCostPct = document.getElementById("whatif-cost-pct");
  const elWhatifRevPct = document.getElementById("whatif-rev-pct");
  const elWhatifProfitPct = document.getElementById("whatif-profit-pct");
  const elPillCostImpact = document.getElementById("pill-cost-impact");
  const elPillRevImpact = document.getElementById("pill-rev-impact");
  const elPillProfitImpact = document.getElementById("pill-profit-impact");

  // Report Center Elements
  const elRepCheckSummary = document.getElementById("rep-check-summary");
  const elRepCheckCosts = document.getElementById("rep-check-costs");
  const elRepCheckCompetitors = document.getElementById("rep-check-competitors");
  const elRepCheckRecommendations = document.getElementById("rep-check-recommendations");
  const elRepCheckForecasts = document.getElementById("rep-check-forecasts");
  const elBtnReportExcel = document.getElementById("btn-report-excel");
  const elBtnReportPrint = document.getElementById("btn-report-print");

  // Report preview outputs
  const elRepSumCost = document.getElementById("rep-sum-cost");
  const elRepSumPrice = document.getElementById("rep-sum-price");
  const elRepSumProfit = document.getElementById("rep-sum-profit");
  const elRepSumMargin = document.getElementById("rep-sum-margin");
  const elRepSumAnnual = document.getElementById("rep-sum-annual");
  const elRepCostPerBottleTxt = document.getElementById("rep-cost-per-bottle-txt");
  const elRepTbodyCosts = document.getElementById("rep-tbody-costs");
  const elRepMarketAvgTxt = document.getElementById("rep-market-avg-txt");
  const elRepTbodyCompetitors = document.getElementById("rep-tbody-competitors");
  const elRepMarketPositionDesc = document.getElementById("rep-market-position-desc");
  const elRepTbodyRecommendations = document.getElementById("rep-tbody-recommendations");
  const elRepForecastAnnualProfitTxt = document.getElementById("rep-forecast-annual-profit-txt");
  const elRepTbodyForecasts = document.getElementById("rep-tbody-forecasts");

  // --- State Variables ---
  let db = {};
  
  // Set current month/year dynamically in header and report
  const now = new Date();
  const dateString = now.toLocaleString('default', { month: 'long', year: 'numeric' });
  elCurrentDateBadge.textContent = dateString;
  document.querySelectorAll(".rep-meta-date").forEach(el => el.textContent = dateString);

  // --- Theme Toggle Handler ---
  function applyTheme(isDark) {
    if (isDark) {
      document.documentElement.classList.remove("light-theme");
      document.documentElement.classList.add("dark-theme");
    } else {
      document.documentElement.classList.remove("dark-theme");
      document.documentElement.classList.add("light-theme");
    }
    // Re-render active charts to reflect color themes
    triggerChartsRebuild();
  }

  // --- Indian Currency Formatter ---
  function formatINR(val, digits = 2) {
    if (isNaN(val) || val === null) val = 0;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: digits,
      minimumFractionDigits: digits
    }).format(val);
  }

  function formatPercent(val) {
    if (isNaN(val) || val === null) val = 0;
    return val.toFixed(1) + "%";
  }

  function formatNumber(val) {
    if (isNaN(val) || val === null) val = 0;
    return new Intl.NumberFormat('en-IN').format(val);
  }

  // --- App Calculations Engine ---
  function getProductionCost() {
    return db.costs.reduce((sum, cost) => sum + (parseFloat(cost.amount) || 0), 0);
  }

  function getMarketMetrics() {
    if (!db.competitors || db.competitors.length === 0) {
      return { avg: 0, highest: 0, lowest: 0, median: 0 };
    }
    const compareField = elCompetitorPriceTypeSelect.value;
    const prices = db.competitors.map(c => parseFloat(c[compareField]) || 0).sort((a, b) => a - b);
    
    const sum = prices.reduce((a, b) => a + b, 0);
    const avg = sum / prices.length;
    const lowest = prices[0];
    const highest = prices[prices.length - 1];
    
    // Median calculation
    let median = 0;
    const mid = Math.floor(prices.length / 2);
    if (prices.length % 2 !== 0) {
      median = prices[mid];
    } else {
      median = (prices[mid - 1] + prices[mid]) / 2;
    }

    return { avg, highest, lowest, median };
  }

  // --- Re-calculation and UI Update pipeline ---
  function updateCalculations() {
    const costPerBottle = getProductionCost();
    const sellingPrice = parseFloat(db.forecast.sellingPrice) || 0;
    
    // 1. Global Header stats
    elHdrCostPerBottle.textContent = formatINR(costPerBottle);
    elHdrSellingPrice.textContent = formatINR(sellingPrice);
    
    const netMarginPercent = sellingPrice > 0 ? ((sellingPrice - costPerBottle) / sellingPrice * 100) : 0;
    elHdrNetMargin.textContent = formatPercent(netMarginPercent);
    if (netMarginPercent < 0) {
      elHdrNetMargin.className = "value text-red";
    } else if (netMarginPercent < 15) {
      elHdrNetMargin.className = "value text-warning";
    } else {
      elHdrNetMargin.className = "value text-success";
    }

    // 2. Cost Calculator Display
    elCostCalcTotal.textContent = formatINR(costPerBottle);
    renderCostListTable();
    renderTopCostComponents(costPerBottle);

    // 3. Competitor Pricing Display
    const market = getMarketMetrics();
    elMarketKpiAvg.textContent = formatINR(market.avg);
    elMarketKpiHigh.textContent = formatINR(market.highest);
    elMarketKpiLow.textContent = formatINR(market.lowest);
    elMarketKpiMedian.textContent = formatINR(market.median);
    
    const priceGap = sellingPrice - market.avg;
    elMarketKpiGap.textContent = (priceGap >= 0 ? "+" : "") + formatINR(priceGap);
    
    if (priceGap > 0.05) {
      elMarketPositionBadge.textContent = "Premium Pricing";
      elMarketPositionBadge.className = "badge badge-danger"; // Premium alert
      elMarketKpiGapCard.style.borderLeft = "4px solid var(--danger)";
    } else if (priceGap < -0.05) {
      elMarketPositionBadge.textContent = "Aggressive Pricing";
      elMarketPositionBadge.className = "badge badge-info"; // Aggressive blue
      elMarketKpiGapCard.style.borderLeft = "4px solid var(--info)";
    } else {
      elMarketPositionBadge.textContent = "Competitive Pricing";
      elMarketPositionBadge.className = "badge badge-success"; // Green matching
      elMarketKpiGapCard.style.borderLeft = "4px solid var(--success)";
    }
    renderCompetitorsTable();

    // 4. Recommendation Engine Calculations
    elEngineCostPerBottle.value = costPerBottle.toFixed(2);
    const targetMargin = parseFloat(elEngineTargetMargin.value) || 0;
    elEngineTargetMarginVal.textContent = targetMargin + "%";
    
    // Average competitor distributor rate
    const avgDistributor = db.competitors.reduce((sum, c) => sum + (parseFloat(c.distributorPrice) || 0), 0) / (db.competitors.length || 1);
    elEngineAvgMarketDist.value = avgDistributor.toFixed(2);

    // Prices calculations
    const priceBreakeven = costPerBottle;
    const priceMin = costPerBottle / (1 - 0.15); // 15% min margin
    const priceRecommended = costPerBottle / (1 - (targetMargin / 100));
    const pricePremium = costPerBottle / (1 - (Math.min(targetMargin + 15, 85) / 100));

    elRecPriceBreakeven.textContent = formatINR(priceBreakeven);
    elRecPriceMin.textContent = formatINR(priceMin);
    elRecPriceRecommended.textContent = formatINR(priceRecommended);
    elRecPricePremium.textContent = formatINR(pricePremium);

    let marginStatus = "";
    if (targetMargin >= 25) {
      marginStatus = `${targetMargin}% Healthy Margin`;
      elRecPriceStatusDesc.className = "rec-status-text text-green";
      document.getElementById("card-recommended").className = "price-rec-card border-green active-rec";
    } else if (targetMargin >= 10) {
      marginStatus = `${targetMargin}% Low Margin`;
      elRecPriceStatusDesc.className = "rec-status-text text-yellow";
      document.getElementById("card-recommended").className = "price-rec-card border-yellow active-rec";
    } else {
      marginStatus = `${targetMargin}% Loss Making Target`;
      elRecPriceStatusDesc.className = "rec-status-text text-red";
      document.getElementById("card-recommended").className = "price-rec-card border-red active-rec";
    }
    elRecPriceStatusDesc.textContent = marginStatus;

    // Price competitiveness score
    // R is recommended, A is competitor average
    let compScore = 100;
    const diffPct = (priceRecommended - avgDistributor) / avgDistributor;
    if (diffPct > 0) {
      compScore = Math.max(10, Math.round(100 - (diffPct * 150))); // Drops quickly if premium
    } else {
      compScore = Math.min(100, Math.round(100 + (Math.abs(diffPct) * 50))); // High score if below average
    }
    elPriceCompScore.textContent = `${compScore}/100`;
    elPriceCompScoreFill.style.width = `${compScore}%`;
    if (compScore >= 80) {
      elPriceCompDesc.textContent = "Highly Competitive: Your target selling price aligns beautifully with market entry levels.";
      elPriceCompScoreFill.className = "meter-bar-fill bg-success";
      elPriceCompScore.style.color = "var(--success)";
    } else if (compScore >= 50) {
      elPriceCompDesc.textContent = "Moderately Competitive: Pricing is at a slight premium. Ensure brand differentiation is strong.";
      elPriceCompScoreFill.className = "meter-bar-fill bg-warning";
      elPriceCompScore.style.color = "var(--warning)";
    } else {
      elPriceCompDesc.textContent = "Premium / Low Competitiveness: High risk of sales volume drop unless target audience is high-end.";
      elPriceCompScoreFill.className = "meter-bar-fill bg-danger";
      elPriceCompScore.style.color = "var(--danger)";
    }

    // 5. Profitability Calculator Display
    elProfCostPerBottle.value = costPerBottle.toFixed(2);
    const profDist = parseFloat(elProfDistPrice.value) || 0;
    const profRetail = parseFloat(elProfRetailPrice.value) || 0;
    const profMrp = parseFloat(elProfMrp.value) || 0;

    const unitProfit = profDist - costPerBottle;
    const unitMargin = profDist > 0 ? (unitProfit / profDist * 100) : 0;
    elProfOutProfit.textContent = formatINR(unitProfit);
    elProfOutMargin.textContent = formatPercent(unitMargin);

    if (unitMargin < 0) {
      elProfOutProfit.className = "value text-red";
      elProfOutMargin.className = "value text-red";
    } else if (unitMargin < 15) {
      elProfOutProfit.className = "value text-warning";
      elProfOutMargin.className = "value text-warning";
    } else {
      elProfOutProfit.className = "value text-success";
      elProfOutMargin.className = "value text-success";
    }

    // MRP Split distribution stack
    const distMargin = Math.max(0, profRetail - profDist);
    const retailMargin = Math.max(0, profMrp - profRetail);
    const totalSplitAmt = costPerBottle + Math.max(0, unitProfit) + distMargin + retailMargin;
    
    // Widths
    const pctCost = (costPerBottle / totalSplitAmt) * 100;
    const pctProfit = (Math.max(0, unitProfit) / totalSplitAmt) * 100;
    const pctDist = (distMargin / totalSplitAmt) * 100;
    const pctRetail = (retailMargin / totalSplitAmt) * 100;

    elSplitSegCost.style.width = `${pctCost}%`;
    elSplitSegCost.querySelector("span").textContent = pctCost > 8 ? formatINR(costPerBottle, 1) : "";
    elSplitSegProfit.style.width = `${pctProfit}%`;
    elSplitSegProfit.querySelector("span").textContent = pctProfit > 8 ? formatINR(Math.max(0, unitProfit), 1) : "";
    elSplitSegDist.style.width = `${pctDist}%`;
    elSplitSegDist.querySelector("span").textContent = pctDist > 8 ? formatINR(distMargin, 1) : "";
    elSplitSegRetail.style.width = `${pctRetail}%`;
    elSplitSegRetail.querySelector("span").textContent = pctRetail > 8 ? formatINR(retailMargin, 1) : "";

    elLegendValCost.textContent = `${formatINR(costPerBottle)} (${formatPercent(pctCost)})`;
    elLegendValProfit.textContent = `${formatINR(Math.max(0, unitProfit))} (${formatPercent(pctProfit)})`;
    elLegendValDist.textContent = `${formatINR(distMargin)} (${formatPercent(pctDist)})`;
    elLegendValRetail.textContent = `${formatINR(retailMargin)} (${formatPercent(pctRetail)})`;

    // Speedometer needle rotation
    // Clamp margin mapping: -10% or below is -90deg, 50% or above is 90deg
    const needleMargin = Math.max(-10, Math.min(50, unitMargin));
    // -10% margin starts at -90deg, 50% margin ends at 90deg
    const angleDeg = -90 + ((needleMargin + 10) / 60) * 180;
    elProfSpeedometerNeedle.style.transform = `rotate(${angleDeg}deg)`;

    if (unitMargin >= 30) {
      elProfSpeedometerStatus.textContent = "Excellent Margin Health";
      elProfSpeedometerStatus.className = "speedometer-desc text-success";
    } else if (unitMargin >= 18) {
      elProfSpeedometerStatus.textContent = "Healthy Margin";
      elProfSpeedometerStatus.className = "speedometer-desc text-success";
    } else if (unitMargin >= 10) {
      elProfSpeedometerStatus.textContent = "Fair Margin";
      elProfSpeedometerStatus.className = "speedometer-desc text-warning";
    } else if (unitMargin > 0) {
      elProfSpeedometerStatus.textContent = "Low Profitability";
      elProfSpeedometerStatus.className = "speedometer-desc text-warning";
    } else {
      elProfSpeedometerStatus.textContent = "Loss Making Operations";
      elProfSpeedometerStatus.className = "speedometer-desc text-red";
    }

    // 6. Projections Forecast calculations
    const dailyCapacity = parseInt(elForecastDailyCapacity.value) || 0;
    let dailySales = parseInt(elForecastDailySales.value) || 0;
    
    // Validation: sales cannot exceed capacity
    if (dailySales > dailyCapacity) {
      dailySales = dailyCapacity;
      elForecastDailySales.value = dailySales;
    }
    
    const workingDays = parseInt(elForecastWorkingDays.value) || 0;
    const forecastPrice = parseFloat(elForecastSellingPrice.value) || 0;

    const monthlyVol = dailySales * workingDays;
    const monthlyRev = monthlyVol * forecastPrice;
    const monthlyCost = monthlyVol * costPerBottle;
    const monthlyProfit = monthlyRev - monthlyCost;

    elForecastOutMonthlyVol.textContent = `${formatNumber(monthlyVol)} bottles`;
    elForecastOutMonthlyRev.textContent = formatINR(monthlyRev);
    elForecastOutMonthlyCost.textContent = formatINR(monthlyCost);
    elForecastOutMonthlyProfit.textContent = formatINR(monthlyProfit);

    if (monthlyProfit < 0) {
      elForecastOutMonthlyProfit.parentElement.className = "forecast-row highlight-profit-row border-red";
      elForecastOutMonthlyProfit.className = "value text-red";
    } else {
      elForecastOutMonthlyProfit.parentElement.className = "forecast-row highlight-profit-row";
      elForecastOutMonthlyProfit.className = "value text-success";
    }

    const annualVol = monthlyVol * 12;
    const annualRev = monthlyRev * 12;
    const annualCost = monthlyCost * 12;
    const annualProfit = monthlyProfit * 12;

    elForecastOutAnnualVol.textContent = `${formatNumber(annualVol)} bottles`;
    elForecastOutAnnualRev.textContent = formatINR(annualRev);
    elForecastOutAnnualProfit.textContent = formatINR(annualProfit);

    // Save forecast inputs back to DB structure
    db.forecast.dailyCapacity = dailyCapacity;
    db.forecast.dailySales = dailySales;
    db.forecast.workingDays = workingDays;
    db.forecast.sellingPrice = forecastPrice;
    Store.saveDB(db);

    // 7. Analytics Dashboard KPIs
    elKpiCostBottle.textContent = formatINR(costPerBottle);
    elKpiSellingPrice.textContent = formatINR(sellingPrice);
    elKpiProfitBottle.textContent = formatINR(sellingPrice - costPerBottle);
    
    if ((sellingPrice - costPerBottle) < 0) {
      elKpiProfitBottle.className = "kpi-value text-red";
    } else {
      elKpiProfitBottle.className = "kpi-value text-teal";
    }
    
    elKpiDailySalesQty.textContent = `Based on ${formatNumber(dailySales)} sold/day`;
    elKpiDailyProfit.textContent = formatINR(dailySales * (sellingPrice - costPerBottle));
    
    elKpiMonthlyVolume.textContent = `${formatNumber(monthlyVol)} bottles/mo`;
    elKpiMonthlyRevenue.textContent = formatINR(monthlyRev);
    elKpiMonthlyProfit.textContent = formatINR(monthlyProfit);
    
    if (monthlyProfit < 0) {
      elKpiMonthlyProfit.className = "kpi-value text-red";
    } else {
      elKpiMonthlyProfit.className = "kpi-value text-emerald";
    }
    
    elKpiAnnualProfit.textContent = formatINR(annualProfit);

    // Render Raw Materials logs
    renderTrendsTable();

    // Render What-If current stats values
    updateWhatIfSimulator();

    // Populate Report Center preview document
    updateReportPreview(costPerBottle, sellingPrice, unitProfit, netMarginPercent, annualProfit, market.avg);

    // Refresh charts
    triggerChartsRebuild();

    // Load top insights engine
    buildBusinessInsights(costPerBottle, sellingPrice, netMarginPercent, avgDistributor);
  }

  // --- Cost Calculator list builder ---
  function renderCostListTable() {
    elTbodyCosts.innerHTML = "";
    db.costs.forEach((cost, idx) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>
          <input type="text" class="table-input cost-input-name" data-id="${cost.id}" value="${cost.name}">
        </td>
        <td>
          <div class="input-wrapper-dense">
            <input type="number" step="0.001" min="0" class="table-input table-input-number cost-input-amount" data-id="${cost.id}" value="${cost.amount}">
          </div>
        </td>
        <td>
          <input type="text" class="table-input cost-input-unit" data-id="${cost.id}" value="${cost.unit}">
        </td>
        <td>
          <input type="text" class="table-input cost-input-notes" data-id="${cost.id}" value="${cost.notes || ''}">
        </td>
        <td class="text-center">
          <button class="btn-icon-table btn-duplicate" data-id="${cost.id}" title="Duplicate this cost component">
            <i class="fa-solid fa-copy"></i>
          </button>
          <button class="btn-icon-table btn-delete" data-id="${cost.id}" title="Delete this cost component">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      `;
      elTbodyCosts.appendChild(row);
    });

    // Add inline event listeners
    document.querySelectorAll(".cost-input-name").forEach(el => {
      el.addEventListener("change", (e) => {
        const id = e.target.getAttribute("data-id");
        const idx = db.costs.findIndex(c => c.id === id);
        if (idx !== -1) {
          db.costs[idx].name = e.target.value;
          Store.saveDB(db);
        }
      });
    });

    document.querySelectorAll(".cost-input-amount").forEach(el => {
      el.addEventListener("change", (e) => {
        const id = e.target.getAttribute("data-id");
        const idx = db.costs.findIndex(c => c.id === id);
        if (idx !== -1) {
          db.costs[idx].amount = Math.max(0, parseFloat(e.target.value) || 0);
          Store.saveDB(db);
          updateCalculations();
        }
      });
    });

    document.querySelectorAll(".cost-input-unit").forEach(el => {
      el.addEventListener("change", (e) => {
        const id = e.target.getAttribute("data-id");
        const idx = db.costs.findIndex(c => c.id === id);
        if (idx !== -1) {
          db.costs[idx].unit = e.target.value;
          Store.saveDB(db);
        }
      });
    });

    document.querySelectorAll(".cost-input-notes").forEach(el => {
      el.addEventListener("change", (e) => {
        const id = e.target.getAttribute("data-id");
        const idx = db.costs.findIndex(c => c.id === id);
        if (idx !== -1) {
          db.costs[idx].notes = e.target.value;
          Store.saveDB(db);
        }
      });
    });

    // Duplicate/Delete button clicks
    document.querySelectorAll("#tbody-costs .btn-duplicate").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = btn.getAttribute("data-id");
        const match = db.costs.find(c => c.id === id);
        if (match) {
          const newCost = {
            id: "cost_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4),
            name: match.name + " (Copy)",
            amount: match.amount,
            unit: match.unit,
            notes: match.notes
          };
          db.costs.push(newCost);
          Store.saveDB(db);
          updateCalculations();
        }
      });
    });

    document.querySelectorAll("#tbody-costs .btn-delete").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        db.costs = db.costs.filter(c => c.id !== id);
        Store.saveDB(db);
        updateCalculations();
      });
    });
  }

  function renderTopCostComponents(totalCost) {
    elCostCalcTopFive.innerHTML = "";
    // Sort components descending
    const sorted = [...db.costs].sort((a, b) => b.amount - a.amount).slice(0, 5);
    
    sorted.forEach(c => {
      const pct = totalCost > 0 ? (c.amount / totalCost * 100) : 0;
      const costItem = document.createElement("div");
      costItem.className = "top-cost-item";
      costItem.innerHTML = `
        <div class="top-cost-item-header">
          <span>${c.name}</span>
          <strong>${formatINR(c.amount)} (${pct.toFixed(1)}%)</strong>
        </div>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" style="width: ${pct}%"></div>
        </div>
      `;
      elCostCalcTopFive.appendChild(costItem);
    });
  }

  // --- Competitor table list builder ---
  function renderCompetitorsTable() {
    elTbodyCompetitors.innerHTML = "";
    db.competitors.forEach(comp => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>
          <input type="text" class="table-input comp-input-brand" data-id="${comp.id}" value="${comp.brand}">
        </td>
        <td>
          <input type="number" step="0.05" class="table-input table-input-number comp-input-dist" data-id="${comp.id}" value="${comp.distributorPrice}">
        </td>
        <td>
          <input type="number" step="0.05" class="table-input table-input-number comp-input-whol" data-id="${comp.id}" value="${comp.wholesalePrice}">
        </td>
        <td>
          <input type="number" step="0.05" class="table-input table-input-number comp-input-ret" data-id="${comp.id}" value="${comp.retailPrice}">
        </td>
        <td>
          <input type="number" step="0.05" class="table-input table-input-number comp-input-mrp" data-id="${comp.id}" value="${comp.mrp}">
        </td>
        <td>
          <input type="text" class="table-input comp-input-region" data-id="${comp.id}" value="${comp.region || ''}">
        </td>
        <td>
          <input type="date" class="table-input comp-input-date" data-id="${comp.id}" value="${comp.date}">
        </td>
        <td class="text-center">
          <button class="btn-icon-table btn-delete" data-id="${comp.id}" title="Delete competitor">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      `;
      elTbodyCompetitors.appendChild(row);
    });

    // Handlers
    document.querySelectorAll(".comp-input-brand").forEach(el => {
      el.addEventListener("change", (e) => {
        const id = e.target.getAttribute("data-id");
        const idx = db.competitors.findIndex(c => c.id === id);
        if (idx !== -1) {
          db.competitors[idx].brand = e.target.value;
          Store.saveDB(db);
        }
      });
    });

    document.querySelectorAll(".comp-input-dist").forEach(el => {
      el.addEventListener("change", (e) => {
        const id = e.target.getAttribute("data-id");
        const idx = db.competitors.findIndex(c => c.id === id);
        if (idx !== -1) {
          db.competitors[idx].distributorPrice = Math.max(0, parseFloat(e.target.value) || 0);
          Store.saveDB(db);
          updateCalculations();
        }
      });
    });

    document.querySelectorAll(".comp-input-whol").forEach(el => {
      el.addEventListener("change", (e) => {
        const id = e.target.getAttribute("data-id");
        const idx = db.competitors.findIndex(c => c.id === id);
        if (idx !== -1) {
          db.competitors[idx].wholesalePrice = Math.max(0, parseFloat(e.target.value) || 0);
          Store.saveDB(db);
          updateCalculations();
        }
      });
    });

    document.querySelectorAll(".comp-input-ret").forEach(el => {
      el.addEventListener("change", (e) => {
        const id = e.target.getAttribute("data-id");
        const idx = db.competitors.findIndex(c => c.id === id);
        if (idx !== -1) {
          db.competitors[idx].retailPrice = Math.max(0, parseFloat(e.target.value) || 0);
          Store.saveDB(db);
          updateCalculations();
        }
      });
    });

    document.querySelectorAll(".comp-input-mrp").forEach(el => {
      el.addEventListener("change", (e) => {
        const id = e.target.getAttribute("data-id");
        const idx = db.competitors.findIndex(c => c.id === id);
        if (idx !== -1) {
          db.competitors[idx].mrp = Math.max(0, parseFloat(e.target.value) || 0);
          Store.saveDB(db);
          updateCalculations();
        }
      });
    });

    document.querySelectorAll(".comp-input-region").forEach(el => {
      el.addEventListener("change", (e) => {
        const id = e.target.getAttribute("data-id");
        const idx = db.competitors.findIndex(c => c.id === id);
        if (idx !== -1) {
          db.competitors[idx].region = e.target.value;
          Store.saveDB(db);
        }
      });
    });

    document.querySelectorAll(".comp-input-date").forEach(el => {
      el.addEventListener("change", (e) => {
        const id = e.target.getAttribute("data-id");
        const idx = db.competitors.findIndex(c => c.id === id);
        if (idx !== -1) {
          db.competitors[idx].date = e.target.value;
          Store.saveDB(db);
        }
      });
    });

    document.querySelectorAll("#tbody-competitors .btn-delete").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        db.competitors = db.competitors.filter(c => c.id !== id);
        Store.saveDB(db);
        updateCalculations();
      });
    });
  }

  // --- Raw Material trends list builder ---
  function renderTrendsTable() {
    elTbodyTrends.innerHTML = "";
    // Sort chronologically reverse
    const sorted = [...db.trends].sort((a, b) => b.month.localeCompare(a.month));
    sorted.forEach((trend) => {
      const parts = trend.month.split('-');
      const date = new Date(parts[0], parts[1] - 1);
      const displayMonthName = date.toLocaleString('default', { month: 'long', year: 'numeric' });

      const row = document.createElement("tr");
      row.innerHTML = `
        <td><strong>${displayMonthName}</strong></td>
        <td>₹${trend.petBottle.toFixed(2)}</td>
        <td>₹${trend.bottleCap.toFixed(2)}</td>
        <td>₹${trend.label.toFixed(2)}</td>
        <td>₹${trend.shrinkWrap.toFixed(2)}</td>
        <td>₹${trend.carton.toFixed(2)}</td>
        <td>₹${trend.diesel.toFixed(2)}</td>
        <td>₹${trend.electricity.toFixed(2)}</td>
        <td>₹${trend.labour.toFixed(2)}</td>
        <td class="text-center">
          <button class="btn-icon-table btn-delete" data-month="${trend.month}" title="Delete this entry">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      `;
      elTbodyTrends.appendChild(row);
    });

    document.querySelectorAll("#tbody-trends .btn-delete").forEach(btn => {
      btn.addEventListener("click", () => {
        const month = btn.getAttribute("data-month");
        db.trends = db.trends.filter(t => t.month !== month);
        Store.saveDB(db);
        updateCalculations();
      });
    });
  }

  // --- Business Insights Engine ---
  function buildBusinessInsights(cost, price, margin, avgDist) {
    elAnalyticsInsightsList.innerHTML = "";

    const insights = [];

    // 1. Cost driver analysis
    const sortedCosts = [...db.costs].sort((a, b) => b.amount - a.amount);
    if (sortedCosts.length > 0 && cost > 0) {
      const topCost = sortedCosts[0];
      const topPct = (topCost.amount / cost) * 100;
      insights.push({
        text: `<strong>${topCost.name}</strong> is the highest cost contributor, representing <strong>${topPct.toFixed(1)}%</strong> of your total production cost per bottle.`,
        type: 'danger',
        icon: 'fa-triangle-exclamation'
      });
    }

    // 2. Transportation insights
    const transportCost = db.costs.find(c => c.name.toLowerCase().includes("transport"));
    if (transportCost && cost > 0) {
      const transPct = (transportCost.amount / cost) * 100;
      if (transPct > 10) {
        insights.push({
          text: `Transportation logistics consumes <strong>${transPct.toFixed(1)}%</strong> of production expense. Optimize route mapping or batch sizes to reduce loading friction.`,
          type: 'warning',
          icon: 'fa-truck-ramp-box'
        });
      }
    }

    // 3. Price positioning
    const gapVal = price - avgDist;
    const gapPct = Math.abs((gapVal / (avgDist || 1)) * 100);
    if (gapVal > 0.05) {
      insights.push({
        text: `Your selling price is positioned at a <strong>${gapPct.toFixed(1)}% premium</strong> above the competitor average. Ensure marketing supports brand exclusivity.`,
        type: 'warning',
        icon: 'fa-arrow-trend-up'
      });
    } else if (gapVal < -0.05) {
      insights.push({
        text: `Your price is <strong>${gapPct.toFixed(1)}% below</strong> market averages. You have a highly aggressive entry point to capture volume, but monitor margins closely.`,
        type: 'success',
        icon: 'fa-percent'
      });
    } else {
      insights.push({
        text: `Your distributor selling price is perfectly aligned with the market average (Competitive Pricing position).`,
        type: 'success',
        icon: 'fa-circle-check'
      });
    }

    // 4. Raw Material Volatility check (Month-on-Month)
    if (db.trends && db.trends.length >= 2) {
      const sortedTrends = [...db.trends].sort((a, b) => b.month.localeCompare(a.month)); // Latest month first
      const latest = sortedTrends[0];
      const previous = sortedTrends[1];
      
      const petDiff = ((latest.petBottle - previous.petBottle) / previous.petBottle) * 100;
      if (Math.abs(petDiff) > 1.5) {
        insights.push({
          text: `PET Preform prices fluctuated by <strong>${petDiff.toFixed(1)}%</strong> MoM (from ₹${previous.petBottle.toFixed(2)} to ₹${latest.petBottle.toFixed(2)}).`,
          type: petDiff > 0 ? 'danger' : 'success',
          icon: petDiff > 0 ? 'fa-arrow-up-right-dots' : 'fa-arrow-down-long'
        });
      }
    }

    // 5. Margin Alert
    if (margin < 15) {
      insights.push({
        text: `Manufacturer margin is currently low (<strong>${margin.toFixed(1)}%</strong>). Review high cost heads or simulate raw material inflation impact in the What-If Simulator.`,
        type: 'danger',
        icon: 'fa-solid fa-triangle-exclamation'
      });
    } else {
      insights.push({
        text: `Business net margin is stable at <strong>${margin.toFixed(1)}%</strong>. High efficiency levels maintain profitability.`,
        type: 'success',
        icon: 'fa-solid fa-chart-line'
      });
    }

    // Render insights list
    insights.forEach(ins => {
      const item = document.createElement("div");
      item.className = `insight-item insight-${ins.type}`;
      item.innerHTML = `
        <i class="fa-solid ${ins.icon}"></i>
        <div>${ins.text}</div>
      `;
      elAnalyticsInsightsList.appendChild(item);
    });
  }

  // --- What-If Scenario Simulator Engine ---
  function updateWhatIfSimulator() {
    const costBaseline = getProductionCost();
    const sellingPriceBaseline = parseFloat(db.forecast.sellingPrice) || 0;
    const workingDays = parseInt(elForecastWorkingDays.value) || 26;
    const salesVolBaseline = (parseInt(elForecastDailySales.value) || 0) * workingDays;
    const prodVolBaseline = (parseInt(elForecastDailyCapacity.value) || 0) * workingDays;

    // Find baseline cost parts
    const petComp = db.costs.find(c => c.name.toLowerCase().includes("pet") || c.name.toLowerCase().includes("bottle"));
    const transComp = db.costs.find(c => c.name.toLowerCase().includes("transport"));
    const labourComp = db.costs.find(c => c.name.toLowerCase().includes("labour") || c.name.toLowerCase().includes("labor"));
    
    const petBaseline = petComp ? parseFloat(petComp.amount) : 1.20;
    const transBaseline = transComp ? parseFloat(transComp.amount) : 0.50;
    const labourBaseline = labourComp ? parseFloat(labourComp.amount) : 0.40;

    // Slider percent changes
    const petPct = parseFloat(elWhatifPet.value) || 0;
    const transPct = parseFloat(elWhatifTransport.value) || 0;
    const labourPct = parseFloat(elWhatifLabour.value) || 0;
    const pricePct = parseFloat(elWhatifPrice.value) || 0;
    const prodPct = parseFloat(elWhatifProd.value) || 0;
    const salesPct = parseFloat(elWhatifSales.value) || 0;

    // Update Slider text badges
    elWhatifPetVal.textContent = (petPct >= 0 ? "+" : "") + petPct + "%";
    elWhatifTransportVal.textContent = (transPct >= 0 ? "+" : "") + transPct + "%";
    elWhatifLabourVal.textContent = (labourPct >= 0 ? "+" : "") + labourPct + "%";
    elWhatifPriceVal.textContent = (pricePct >= 0 ? "+" : "") + pricePct + "%";
    elWhatifProdVal.textContent = (prodPct >= 0 ? "+" : "") + prodPct + "%";
    elWhatifSalesVal.textContent = (salesPct >= 0 ? "+" : "") + salesPct + "%";

    // Sliders styling track highlights
    document.querySelectorAll(".slider-group-block input[type='range']").forEach(slider => {
      const val = slider.value;
      const min = slider.min;
      const max = slider.max;
      const pct = (val - min) / (max - min) * 100;
      slider.style.background = `linear-gradient(to right, var(--primary) 0%, var(--primary) ${pct}%, var(--border-color) ${pct}%, var(--border-color) 100%)`;
    });

    // Compute Simulated parameters
    const petSim = petBaseline * (1 + petPct / 100);
    const transSim = transBaseline * (1 + transPct / 100);
    const labourSim = labourBaseline * (1 + labourPct / 100);

    const costSimulated = costBaseline - petBaseline - transBaseline - labourBaseline + petSim + transSim + labourSim;
    const priceSimulated = sellingPriceBaseline * (1 + pricePct / 100);
    
    const prodVolSim = prodVolBaseline * (1 + prodPct / 100);
    let salesVolSim = salesVolBaseline * (1 + salesPct / 100);
    if (salesVolSim > prodVolSim) {
      salesVolSim = prodVolSim; // Clamp sales to production capacity
    }

    // Baseline Metrics
    const revBaseline = salesVolBaseline * sellingPriceBaseline;
    const expBaseline = salesVolBaseline * costBaseline;
    const profitBaseline = revBaseline - expBaseline;
    const marginBaseline = sellingPriceBaseline > 0 ? (profitBaseline / revBaseline * 100) : 0;

    // Simulated Metrics
    const revSim = salesVolSim * priceSimulated;
    const expSim = salesVolSim * costSimulated;
    const profitSim = revSim - expSim;
    const marginSim = priceSimulated > 0 ? ((priceSimulated - costSimulated) / priceSimulated * 100) : 0;

    // Display Current
    elWhatifCurCost.textContent = formatINR(costBaseline);
    elWhatifCurRev.textContent = formatINR(revBaseline, 0);
    elWhatifCurProfit.textContent = formatINR(profitBaseline, 0);
    elWhatifCurMargin.textContent = formatPercent(marginBaseline);

    // Display Simulated
    elWhatifSimCost.textContent = formatINR(costSimulated);
    elWhatifSimRev.textContent = formatINR(revSim, 0);
    elWhatifSimProfit.textContent = formatINR(profitSim, 0);
    elWhatifSimMargin.textContent = formatPercent(marginSim);

    // Pct change calculations
    const costDiffPct = costBaseline > 0 ? ((costSimulated - costBaseline) / costBaseline * 100) : 0;
    const revDiffPct = revBaseline > 0 ? ((revSim - revBaseline) / revBaseline * 100) : 0;
    const profitDiffPct = profitBaseline > 0 ? ((profitSim - profitBaseline) / profitBaseline * 100) : 0;

    elWhatifCostPct.textContent = (costDiffPct >= 0 ? "+" : "") + costDiffPct.toFixed(1) + "%";
    elWhatifRevPct.textContent = (revDiffPct >= 0 ? "+" : "") + revDiffPct.toFixed(1) + "%";
    elWhatifProfitPct.textContent = (profitDiffPct >= 0 ? "+" : "") + profitDiffPct.toFixed(1) + "%";

    // Set badges colors based on impact
    if (costDiffPct > 0.05) { elPillCostImpact.className = "impact-pill text-red"; }
    else if (costDiffPct < -0.05) { elPillCostImpact.className = "impact-pill text-success"; }
    else { elPillCostImpact.className = "impact-pill"; }

    if (revDiffPct > 0.05) { elPillRevImpact.className = "impact-pill text-success"; }
    else if (revDiffPct < -0.05) { elPillRevImpact.className = "impact-pill text-red"; }
    else { elPillRevImpact.className = "impact-pill"; }

    if (profitDiffPct > 0.05) { elPillProfitImpact.className = "impact-pill text-success"; }
    else if (profitDiffPct < -0.05) { elPillProfitImpact.className = "impact-pill text-red"; }
    else { elPillProfitImpact.className = "impact-pill"; }

    // Re-render What-if chart
    Charts.renderWhatIfComparison('chart-whatif-comparison', 
      { cost: costBaseline, revenue: revBaseline, profit: profitBaseline },
      { cost: costSimulated, revenue: revSim, profit: profitSim }
    );
  }

  // --- Report Center preview document populate ---
  function updateReportPreview(cost, price, unitProf, margin, annualProf, marketAvg) {
    // Top summary
    elRepSumCost.textContent = formatINR(cost);
    elRepSumPrice.textContent = formatINR(price);
    elRepSumProfit.textContent = formatINR(unitProf);
    elRepSumMargin.textContent = formatPercent(margin);
    elRepSumAnnual.textContent = formatINR(annualProf, 0);
    elRepCostPerBottleTxt.textContent = formatINR(cost);

    // Section 1: Cost breakdown table
    elRepTbodyCosts.innerHTML = "";
    db.costs.forEach(c => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${c.name}</td>
        <td style="text-align: right; font-weight: 500;">${formatINR(c.amount)}</td>
        <td>${c.unit}</td>
        <td>${c.notes || ''}</td>
      `;
      elRepTbodyCosts.appendChild(row);
    });

    // Section 2: Competitors
    elRepMarketAvgTxt.textContent = formatINR(marketAvg);
    elRepTbodyCompetitors.innerHTML = "";
    db.competitors.forEach(comp => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${comp.brand}</td>
        <td style="text-align: right;">${formatINR(comp.distributorPrice)}</td>
        <td style="text-align: right;">${formatINR(comp.wholesalePrice)}</td>
        <td style="text-align: right;">${formatINR(comp.retailPrice)}</td>
        <td style="text-align: right;">${formatINR(comp.mrp)}</td>
        <td>${comp.region || ''}</td>
      `;
      elRepTbodyCompetitors.appendChild(row);
    });

    const gap = price - marketAvg;
    if (gap > 0.05) {
      elRepMarketPositionDesc.textContent = `Premium Pricing Assessment: Your distributor rate of ${formatINR(price)} is positioned ${formatPercent((gap/marketAvg)*100)} above competitor average.`;
    } else if (gap < -0.05) {
      elRepMarketPositionDesc.textContent = `Aggressive Pricing Assessment: Your distributor rate of ${formatINR(price)} is positioned ${formatPercent(Math.abs((gap/marketAvg)*100))} below competitor average.`;
    } else {
      elRepMarketPositionDesc.textContent = `Competitive Pricing Assessment: Your distributor rate aligns perfectly with competitor averages.`;
    }

    // Section 3: Recommendations table
    elRepTbodyRecommendations.innerHTML = "";
    const targetMargin = parseFloat(elEngineTargetMargin.value) || 0;
    const recommendationsData = [
      { name: "Break-Even Price", price: cost, profit: 0, margin: 0, desc: "Production cost floor" },
      { name: "Minimum Selling Price", price: cost / (1 - 0.15), profit: (cost / (1 - 0.15)) - cost, margin: 15, desc: "15% low-margin benchmark" },
      { name: "Recommended Price", price: cost / (1 - (targetMargin / 100)), profit: (cost / (1 - (targetMargin / 100))) - cost, margin: targetMargin, desc: `${targetMargin}% target margin rate` },
      { name: "Premium Selling Price", price: cost / (1 - (Math.min(targetMargin + 15, 85) / 100)), profit: (cost / (1 - (Math.min(targetMargin + 15, 85) / 100))) - cost, margin: Math.min(targetMargin + 15, 85), desc: "High brand equity rate" }
    ];

    recommendationsData.forEach(r => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td><strong>${r.name}</strong></td>
        <td style="text-align: right; font-weight: 500;">${formatINR(r.price)}</td>
        <td style="text-align: right;">${formatINR(r.profit)}</td>
        <td style="text-align: right;">${r.margin}%</td>
        <td>${r.desc}</td>
      `;
      elRepTbodyRecommendations.appendChild(row);
    });

    // Section 4: Projections Timeline
    elRepForecastAnnualProfitTxt.textContent = formatINR(annualProf, 0);
    elRepTbodyForecasts.innerHTML = "";
    const dailySales = parseInt(elForecastDailySales.value) || 0;
    const workingDays = parseInt(elForecastWorkingDays.value) || 26;
    const monthlyVol = dailySales * workingDays;
    
    const intervals = [1, 3, 6, 12];
    intervals.forEach(months => {
      const mVol = monthlyVol * months;
      const mRev = mVol * price;
      const mCost = mVol * cost;
      const mProf = mRev - mCost;
      
      const row = document.createElement("tr");
      row.innerHTML = `
        <td><strong>${months} Month${months > 1 ? 's' : ''} Period</strong></td>
        <td style="text-align: right;">${formatNumber(mVol)}</td>
        <td style="text-align: right;">${formatINR(mRev, 0)}</td>
        <td style="text-align: right;">${formatINR(mCost, 0)}</td>
        <td style="text-align: right; font-weight: 600;" class="${mProf < 0 ? 'text-red' : 'text-success'}">${formatINR(mProf, 0)}</td>
      `;
      elRepTbodyForecasts.appendChild(row);
    });

    // Hide/show report preview blocks based on configuration checkboxes
    document.getElementById("rep-sec-summary").style.display = elRepCheckSummary.checked ? "block" : "none";
    document.getElementById("rep-sec-costs").style.display = elRepCheckCosts.checked ? "block" : "none";
    document.getElementById("rep-sec-competitors").style.display = elRepCheckCompetitors.checked ? "block" : "none";
    document.getElementById("rep-sec-recommendations").style.display = elRepCheckRecommendations.checked ? "block" : "none";
    document.getElementById("rep-sec-forecasts").style.display = elRepCheckForecasts.checked ? "block" : "none";
  }

  // --- Charts builder triggers ---
  function triggerChartsRebuild() {
    if (typeof Chart === 'undefined') {
      console.warn("Chart.js is not defined. Skipping charts rendering.");
      return;
    }
    const activeSection = document.querySelector(".dashboard-section.active").id;
    const costPerBottle = getProductionCost();
    
    // Overview dashboard charts
    if (activeSection === 'section-analytics') {
      const dailySales = parseInt(elForecastDailySales.value) || 0;
      const workingDays = parseInt(elForecastWorkingDays.value) || 26;
      const monthlyVol = dailySales * workingDays;
      const sellingPrice = parseFloat(db.forecast.sellingPrice) || 0;

      Charts.renderForecastProjection('chart-analytics-forecast', monthlyVol * sellingPrice, monthlyVol * costPerBottle, monthlyVol * (sellingPrice - costPerBottle), 12);
      Charts.renderCostPie('chart-analytics-cost-pie', db.costs);
      Charts.renderCompetitorComparison('chart-analytics-competitors', db.competitors, elCompetitorPriceTypeSelect.value);
    }

    // Cost section pie chart
    if (activeSection === 'section-cost-calc') {
      Charts.renderCostPie('chart-cost-pie', db.costs);
    }

    // Competitor section comparison charts
    if (activeSection === 'section-market-tracker') {
      Charts.renderCompetitorComparison('chart-market-comparison', db.competitors, 'all');
      Charts.renderCompetitorComparison('chart-market-trend', db.competitors, elCompetitorPriceTypeSelect.value);
    }

    // Forecast projection timeline chart
    if (activeSection === 'section-forecast') {
      const range = parseInt(elForecastTimeRangeSelect.value) || 12;
      const dailySales = parseInt(elForecastDailySales.value) || 0;
      const workingDays = parseInt(elForecastWorkingDays.value) || 26;
      const monthlyVol = dailySales * workingDays;
      const sellingPrice = parseFloat(db.forecast.sellingPrice) || 0;
      Charts.renderForecastProjection('chart-forecast-projection', monthlyVol * sellingPrice, monthlyVol * costPerBottle, monthlyVol * (sellingPrice - costPerBottle), range);
    }

    // Raw material trends charts
    if (activeSection === 'section-raw-trends') {
      Charts.renderTrendPetDiesel('chart-trend-pet-diesel', db.trends);
      Charts.renderTrendPackagingUtil('chart-trend-packaging-util', db.trends);
    }
  }

  // --- Sidebar & Section Navigation switcher ---
  function initNavigation() {
    elNavItems.forEach(item => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        
        elNavItems.forEach(el => el.classList.remove("active"));
        item.classList.add("active");

        const targetSectionId = item.getAttribute("data-target");
        document.querySelectorAll(".dashboard-section").forEach(sec => sec.classList.remove("active"));
        document.getElementById(targetSectionId).classList.add("active");

        // Update Title in header
        elPageTitle.textContent = item.querySelector("span").textContent;

        // Rebuild charts in the newly shown section
        triggerChartsRebuild();

        // Close sidebar on mobile
        elSidebar.classList.remove("active");
      });
    });

    // Mobile Hamburger Menu Trigger
    elMobileMenuBtn.addEventListener("click", () => {
      elSidebar.classList.add("active");
    });

    elSidebarCloseBtn.addEventListener("click", () => {
      elSidebar.classList.remove("active");
    });
  }

  // --- Excel sheet generator using SheetJS ---
  function exportExcel() {
    if (typeof XLSX === 'undefined') {
      alert("Excel export library (SheetJS) is not loaded yet. Please try again in a moment.");
      return;
    }
    const costPerBottle = getProductionCost();
    const sellingPrice = parseFloat(db.forecast.sellingPrice) || 0;
    const dailySales = parseInt(elForecastDailySales.value) || 0;
    const workingDays = parseInt(elForecastWorkingDays.value) || 26;
    const monthlyVol = dailySales * workingDays;

    // Create workbook
    const wb = XLSX.utils.book_new();

    // 1. Overview sheet
    const overviewData = [
      ["AQUAPROFIT BUSINESS DATA SUMMARY"],
      ["Date Generated", dateString],
      [],
      ["Key Metrics", "Value"],
      ["Cost Per Bottle", costPerBottle],
      ["Distributor Selling Price", sellingPrice],
      ["Profit Per Bottle", sellingPrice - costPerBottle],
      ["Daily Sales Volume", dailySales],
      ["Monthly Sales Volume", monthlyVol],
      ["Monthly Revenue", monthlyVol * sellingPrice],
      ["Monthly Production Cost", monthlyVol * costPerBottle],
      ["Monthly Profit", monthlyVol * (sellingPrice - costPerBottle)],
      ["Annual Projected Profit", monthlyVol * (sellingPrice - costPerBottle) * 12]
    ];
    const wsOverview = XLSX.utils.aoa_to_sheet(overviewData);
    XLSX.utils.book_append_sheet(wb, wsOverview, "Executive Summary");

    // 2. Costs sheet
    const costsHeader = [["Cost Component", "Amount per Bottle (₹)", "Unit Type", "Notes"]];
    const costsRows = db.costs.map(c => [c.name, c.amount, c.unit, c.notes || '']);
    const wsCosts = XLSX.utils.aoa_to_sheet(costsHeader.concat(costsRows));
    XLSX.utils.book_append_sheet(wb, wsCosts, "Cost Structure");

    // 3. Competitors sheet
    const compsHeader = [["Competitor Brand", "Distributor Price", "Wholesale Price", "Retail Price", "MRP", "Region", "Survey Date"]];
    const compsRows = db.competitors.map(c => [c.brand, c.distributorPrice, c.wholesalePrice, c.retailPrice, c.mrp, c.region || '', c.date]);
    const wsComps = XLSX.utils.aoa_to_sheet(compsHeader.concat(compsRows));
    XLSX.utils.book_append_sheet(wb, wsComps, "Competitors Survey");

    // 4. Forecast sheet
    const forecastHeader = [["Timeline Period", "Sales Volume (Qty)", "Revenue Forecast (₹)", "Cost Forecast (₹)", "Net Profit Forecast (₹)"]];
    const forecastRows = [1, 3, 6, 12].map(months => {
      const vol = monthlyVol * months;
      const rev = vol * sellingPrice;
      const costVal = vol * costPerBottle;
      const prof = rev - costVal;
      return [`${months} Month(s)`, vol, rev, costVal, prof];
    });
    const wsForecast = XLSX.utils.aoa_to_sheet(forecastHeader.concat(forecastRows));
    XLSX.utils.book_append_sheet(wb, wsForecast, "Financial Forecast");

    // 5. Raw Material trends sheet
    const trendsHeader = [["Month Period", "PET Bottle Price", "Bottle Cap Price", "Label Price", "Shrink Film Price", "Carton Price", "Diesel Price", "Electricity Price", "Labour cost"]];
    const trendsRows = db.trends.map(t => [t.month, t.petBottle, t.bottleCap, t.label, t.shrinkWrap, t.carton, t.diesel, t.electricity, t.labour]);
    const wsTrends = XLSX.utils.aoa_to_sheet(trendsHeader.concat(trendsRows));
    XLSX.utils.book_append_sheet(wb, wsTrends, "Raw Material Trends");

    // Trigger Excel download
    XLSX.writeFile(wb, `aquaprofit_analytics_report_${new Date().toISOString().split('T')[0]}.xlsx`);
  }

  // --- Dialog Modals Show/Hide binds ---
  function initModalBinds() {
    // Costs Modal
    elBtnAddCost.addEventListener("click", () => elModalAddCost.classList.add("active"));
    elModalAddCostClose.addEventListener("click", () => elModalAddCost.classList.remove("active"));
    
    elFormAddCost.addEventListener("submit", (e) => {
      e.preventDefault();
      const newCost = {
        id: "cost_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4),
        name: document.getElementById("new-cost-name").value,
        amount: parseFloat(document.getElementById("new-cost-amount").value) || 0,
        unit: document.getElementById("new-cost-unit").value,
        notes: document.getElementById("new-cost-notes").value
      };
      db.costs.push(newCost);
      Store.saveDB(db);
      elModalAddCost.classList.remove("active");
      elFormAddCost.reset();
      updateCalculations();
    });

    // Competitors Modal
    elBtnAddCompetitor.addEventListener("click", () => elModalAddCompetitor.classList.add("active"));
    elModalAddCompClose.addEventListener("click", () => elModalAddCompetitor.classList.remove("active"));
    
    elFormAddCompetitor.addEventListener("submit", (e) => {
      e.preventDefault();
      const newComp = {
        id: "comp_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4),
        brand: document.getElementById("new-comp-brand").value,
        distributorPrice: parseFloat(document.getElementById("new-comp-distributor").value) || 0,
        wholesalePrice: parseFloat(document.getElementById("new-comp-wholesale").value) || 0,
        retailPrice: parseFloat(document.getElementById("new-comp-retail").value) || 0,
        mrp: parseFloat(document.getElementById("new-comp-mrp").value) || 0,
        region: document.getElementById("new-comp-region").value,
        date: new Date().toISOString().split('T')[0]
      };
      db.competitors.push(newComp);
      Store.saveDB(db);
      elModalAddCompetitor.classList.remove("active");
      elFormAddCompetitor.reset();
      updateCalculations();
    });

    // Trends Modal
    elBtnAddTrend.addEventListener("click", () => elModalAddTrend.classList.add("active"));
    elModalAddTrendClose.addEventListener("click", () => elModalAddTrend.classList.remove("active"));
    
    elFormAddTrend.addEventListener("submit", (e) => {
      e.preventDefault();
      const monthInput = document.getElementById("new-trend-month").value;
      
      // Check if month already exists
      const matchIdx = db.trends.findIndex(t => t.month === monthInput);
      
      const newTrend = {
        month: monthInput,
        petBottle: parseFloat(document.getElementById("new-trend-pet").value) || 0,
        bottleCap: parseFloat(document.getElementById("new-trend-cap").value) || 0,
        label: parseFloat(document.getElementById("new-trend-label").value) || 0,
        shrinkWrap: parseFloat(document.getElementById("new-trend-shrink").value) || 0,
        carton: parseFloat(document.getElementById("new-trend-carton").value) || 0,
        diesel: parseFloat(document.getElementById("new-trend-diesel").value) || 0,
        electricity: parseFloat(document.getElementById("new-trend-electricity").value) || 0,
        labour: parseFloat(document.getElementById("new-trend-labour").value) || 0
      };

      if (matchIdx !== -1) {
        // Overwrite
        db.trends[matchIdx] = newTrend;
      } else {
        db.trends.push(newTrend);
      }
      Store.saveDB(db);
      elModalAddTrend.classList.remove("active");
      elFormAddTrend.reset();
      updateCalculations();
    });

    // Close modal clicking outside
    window.addEventListener("click", (e) => {
      if (e.target === elModalAddCost) elModalAddCost.classList.remove("active");
      if (e.target === elModalAddCompetitor) elModalAddCompetitor.classList.remove("active");
      if (e.target === elModalAddTrend) elModalAddTrend.classList.remove("active");
    });
  }

  // --- What-if Simulator Sliders listener ---
  function initWhatIfBinds() {
    const sliders = [elWhatifPet, elWhatifTransport, elWhatifLabour, elWhatifPrice, elWhatifProd, elWhatifSales];
    sliders.forEach(slider => {
      slider.addEventListener("input", updateWhatIfSimulator);
    });

    elBtnResetWhatif.addEventListener("click", () => {
      sliders.forEach(s => s.value = 0);
      updateWhatIfSimulator();
    });
  }

  // --- File operations (Backup & Restore) binds ---
  function initFileOperationsBinds() {
    elBtnBackup.addEventListener("click", () => {
      Store.backup();
    });

    elBtnRestoreTrigger.addEventListener("click", () => {
      elInputRestore.click();
    });

    elInputRestore.addEventListener("change", (e) => {
      if (e.target.files.length > 0) {
        Store.restore(e.target.files[0])
          .then((newDb) => {
            db = newDb;
            updateCalculations();
            alert("Database successfully restored from backup! Refreshing calculations...");
          })
          .catch((err) => {
            alert("Restore failed: " + err.message);
          });
      }
    });

    elBtnResetDb.addEventListener("click", () => {
      if (confirm("WARNING: Are you sure you want to reset all data? This will clear all custom cost components, competitor price logs, and inflation logs, restoring original default settings.")) {
        db = Store.resetToDefaults();
        updateCalculations();
        alert("Database successfully reset to initial default logs.");
      }
    });
  }

  // --- Initialization ---
  function init() {
    // Load Database state
    db = Store.getDB();

    // Set slider defaults in sliders
    elEngineTargetMargin.value = db.forecast.targetMargin || 30;
    elForecastDailyCapacity.value = db.forecast.dailyCapacity || 12000;
    elForecastDailySales.value = db.forecast.dailySales || 10000;
    elForecastWorkingDays.value = db.forecast.workingDays || 26;
    elForecastSellingPrice.value = db.forecast.sellingPrice || 9.50;

    // Profitability setup defaults
    elProfDistPrice.value = db.forecast.sellingPrice || 9.50;
    elProfRetailPrice.value = db.forecast.retailPrice || 15.00;
    elProfMrp.value = db.forecast.mrp || 20.00;

    // Load initial theme
    const darkThemeSelected = localStorage.getItem("aquaprofit_dark_theme") === "true";
    if (darkThemeSelected) elThemeToggleBtn.classList.add("dark-mode-active");
    applyTheme(darkThemeSelected);

    // Binds Navigations
    initNavigation();

    // Binds Forms and Modals
    initModalBinds();

    // Binds What-if simulator
    initWhatIfBinds();

    // Binds file operations
    initFileOperationsBinds();

    // Input changes triggers re-calculation
    elCompetitorPriceTypeSelect.addEventListener("change", updateCalculations);
    elEngineTargetMargin.addEventListener("input", updateCalculations);
    
    elProfDistPrice.addEventListener("change", (e) => {
      elForecastSellingPrice.value = e.target.value;
      updateCalculations();
    });
    elProfRetailPrice.addEventListener("change", updateCalculations);
    elProfMrp.addEventListener("change", updateCalculations);

    elForecastDailyCapacity.addEventListener("change", updateCalculations);
    elForecastDailySales.addEventListener("change", updateCalculations);
    elForecastWorkingDays.addEventListener("change", updateCalculations);
    
    elForecastSellingPrice.addEventListener("change", (e) => {
      elProfDistPrice.value = e.target.value;
      updateCalculations();
    });
    elForecastTimeRangeSelect.addEventListener("change", updateCalculations);

    // Theme Switch Btn click
    elThemeToggleBtn.addEventListener("click", () => {
      const isCurrentlyDark = document.documentElement.classList.contains("dark-theme");
      const makeDark = !isCurrentlyDark;
      localStorage.setItem("aquaprofit_dark_theme", makeDark ? "true" : "false");
      applyTheme(makeDark);
    });

    // Report print and export triggers
    elBtnReportExcel.addEventListener("click", exportExcel);
    
    elBtnReportPrint.addEventListener("click", () => {
      window.print();
    });

    // Handle report checkbox updates
    const repChecks = [elRepCheckSummary, elRepCheckCosts, elRepCheckCompetitors, elRepCheckRecommendations, elRepCheckForecasts];
    repChecks.forEach(chk => {
      chk.addEventListener("change", () => {
        const costPerBottle = getProductionCost();
        const sellingPrice = parseFloat(db.forecast.sellingPrice) || 0;
        const unitProfit = sellingPrice - costPerBottle;
        const netMarginPercent = sellingPrice > 0 ? (unitProfit / sellingPrice * 100) : 0;
        const dailySales = parseInt(elForecastDailySales.value) || 0;
        const workingDays = parseInt(elForecastWorkingDays.value) || 26;
        const annualProfit = (dailySales * workingDays) * unitProfit * 12;
        const market = getMarketMetrics();

        updateReportPreview(costPerBottle, sellingPrice, unitProfit, netMarginPercent, annualProfit, market.avg);
      });
    });

    // Initial triggers calculations
    updateCalculations();
  }

  init();
});
