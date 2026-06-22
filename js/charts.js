// js/charts.js

const Charts = {
  instances: {},

  // Helper to destroy a chart if it exists
  destroyChart(id) {
    if (this.instances[id]) {
      this.instances[id].destroy();
      delete this.instances[id];
    }
  },

  // Get shared theme options based on body class
  getChartTheme() {
    const isDark = document.documentElement.classList.contains('dark-theme');
    return {
      textColor: isDark ? '#9ca3af' : '#4b5563',
      gridColor: isDark ? '#1f2937' : '#e5e7eb',
      tooltipBg: isDark ? '#111827' : '#ffffff',
      tooltipColor: isDark ? '#f3f4f6' : '#1f2937',
      tooltipBorder: isDark ? '#374151' : '#e5e7eb'
    };
  },

  // 1. Cost Breakdown Pie/Doughnut Chart
  renderCostPie(canvasId, costs) {
    this.destroyChart(canvasId);
    
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    // Filter costs with positive values
    const activeCosts = costs.filter(c => c.amount > 0);
    const labels = activeCosts.map(c => c.name);
    const data = activeCosts.map(c => c.amount);
    
    // Premium theme colors
    const colors = [
      '#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6',
      '#06b6d4', '#ec4899', '#14b8a6', '#6366f1', '#f97316',
      '#a855f7', '#059669', '#b91c1c', '#475569'
    ];

    const theme = this.getChartTheme();

    this.instances[canvasId] = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: colors.slice(0, activeCosts.length),
          borderWidth: 2,
          borderColor: document.documentElement.classList.contains('dark-theme') ? '#111827' : '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'right',
            labels: {
              color: theme.textColor,
              font: { family: 'Inter', size: 10 }
            }
          },
          tooltip: {
            backgroundColor: theme.tooltipBg,
            titleColor: theme.tooltipColor,
            bodyColor: theme.tooltipColor,
            borderColor: theme.tooltipBorder,
            borderWidth: 1,
            callbacks: {
              label: function(context) {
                const val = context.raw || 0;
                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                const pct = ((val / total) * 100).toFixed(1);
                return ` ₹${val.toFixed(2)} (${pct}%)`;
              }
            }
          }
        },
        cutout: '60%'
      }
    });
  },

  // 2. Competitor Price Comparison Bar Chart
  renderCompetitorComparison(canvasId, competitors, priceType = 'distributorPrice') {
    this.destroyChart(canvasId);
    
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const theme = this.getChartTheme();
    const brands = competitors.map(c => c.brand);

    // Prepare datasets for Distributor, Wholesale, Retail, MRP
    const datasets = [
      {
        label: 'Distributor Price',
        data: competitors.map(c => c.distributorPrice),
        backgroundColor: '#2563eb',
        hidden: priceType !== 'distributorPrice' && priceType !== 'all'
      },
      {
        label: 'Wholesale Price',
        data: competitors.map(c => c.wholesalePrice),
        backgroundColor: '#10b981',
        hidden: priceType !== 'wholesalePrice' && priceType !== 'all'
      },
      {
        label: 'Retail Price',
        data: competitors.map(c => c.retailPrice),
        backgroundColor: '#f59e0b',
        hidden: priceType !== 'retailPrice' && priceType !== 'all'
      },
      {
        label: 'MRP',
        data: competitors.map(c => c.mrp),
        backgroundColor: '#8b5cf6',
        hidden: priceType !== 'mrp' && priceType !== 'all'
      }
    ];

    // Filter out hidden datasets unless we specifically passed "all"
    let activeDatasets = datasets;
    if (priceType !== 'all') {
      activeDatasets = datasets.filter(d => d.label === (
        priceType === 'distributorPrice' ? 'Distributor Price' :
        priceType === 'wholesalePrice' ? 'Wholesale Price' :
        priceType === 'retailPrice' ? 'Retail Price' : 'MRP'
      ));
    }

    this.instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: brands,
        datasets: activeDatasets
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: theme.textColor }
          },
          y: {
            grid: { color: theme.gridColor },
            ticks: {
              color: theme.textColor,
              callback: value => '₹' + value
            }
          }
        },
        plugins: {
          legend: {
            labels: { color: theme.textColor }
          },
          tooltip: {
            backgroundColor: theme.tooltipBg,
            titleColor: theme.tooltipColor,
            bodyColor: theme.tooltipColor,
            borderColor: theme.tooltipBorder,
            borderWidth: 1,
            callbacks: {
              label: context => ` ${context.dataset.label}: ₹${context.raw.toFixed(2)}`
            }
          }
        }
      }
    });
  },

  // 3. Forecast Projections Timeline Bar Chart
  renderForecastProjection(canvasId, monthlyRevenue, monthlyCost, monthlyProfit, months = 12) {
    this.destroyChart(canvasId);
    
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const theme = this.getChartTheme();
    const labels = [];
    const revenueData = [];
    const costData = [];
    const profitData = [];

    for (let i = 1; i <= months; i++) {
      labels.push(`Month ${i}`);
      revenueData.push(monthlyRevenue * i);
      costData.push(monthlyCost * i);
      profitData.push(monthlyProfit * i);
    }

    this.instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Cumulative Revenue',
            data: revenueData,
            backgroundColor: 'rgba(37, 99, 235, 0.8)',
            borderColor: '#2563eb',
            borderWidth: 1
          },
          {
            label: 'Cumulative Cost',
            data: costData,
            backgroundColor: 'rgba(239, 68, 68, 0.7)',
            borderColor: '#ef4444',
            borderWidth: 1
          },
          {
            label: 'Cumulative Net Profit',
            data: profitData,
            backgroundColor: 'rgba(16, 185, 129, 0.85)',
            borderColor: '#10b981',
            borderWidth: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: theme.textColor }
          },
          y: {
            grid: { color: theme.gridColor },
            ticks: {
              color: theme.textColor,
              callback: function(value) {
                if (value >= 100000) {
                  return '₹' + (value / 100000).toFixed(1) + ' L';
                } else if (value >= 1000) {
                  return '₹' + (value / 1000).toFixed(0) + ' K';
                }
                return '₹' + value;
              }
            }
          }
        },
        plugins: {
          legend: {
            labels: { color: theme.textColor }
          },
          tooltip: {
            backgroundColor: theme.tooltipBg,
            titleColor: theme.tooltipColor,
            bodyColor: theme.tooltipColor,
            borderColor: theme.tooltipBorder,
            borderWidth: 1,
            callbacks: {
              label: context => ` ${context.dataset.label}: ₹${context.raw.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`
            }
          }
        }
      }
    });
  },

  // 4. Raw Material Trend Tracker Chart (PET & Diesel Dual Axis)
  renderTrendPetDiesel(canvasId, trends) {
    this.destroyChart(canvasId);
    
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const theme = this.getChartTheme();
    // Sort trends chronologically
    const sortedTrends = [...trends].sort((a, b) => a.month.localeCompare(b.month));
    const labels = sortedTrends.map(t => {
      const parts = t.month.split('-');
      const date = new Date(parts[0], parts[1] - 1);
      return date.toLocaleString('default', { month: 'short', year: '2-digit' });
    });

    this.instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'PET Bottle (₹/bottle)',
            data: sortedTrends.map(t => t.petBottle),
            borderColor: '#2563eb',
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            yAxisID: 'yPET',
            tension: 0.3,
            fill: true
          },
          {
            label: 'Diesel Fuel (₹/Litre)',
            data: sortedTrends.map(t => t.diesel),
            borderColor: '#dc2626',
            backgroundColor: 'rgba(220, 38, 38, 0.05)',
            yAxisID: 'yDiesel',
            tension: 0.3,
            fill: true
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false,
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: theme.textColor }
          },
          yPET: {
            type: 'linear',
            display: true,
            position: 'left',
            grid: { color: theme.gridColor },
            ticks: {
              color: '#2563eb',
              callback: value => '₹' + value.toFixed(2)
            },
            title: {
              display: true,
              text: 'PET Bottle Cost (₹)',
              color: '#2563eb'
            }
          },
          yDiesel: {
            type: 'linear',
            display: true,
            position: 'right',
            grid: { drawOnChartArea: false },
            ticks: {
              color: '#dc2626',
              callback: value => '₹' + value.toFixed(0)
            },
            title: {
              display: true,
              text: 'Diesel Fuel Price (₹)',
              color: '#dc2626'
            }
          }
        },
        plugins: {
          legend: {
            labels: { color: theme.textColor }
          },
          tooltip: {
            backgroundColor: theme.tooltipBg,
            titleColor: theme.tooltipColor,
            bodyColor: theme.tooltipColor,
            borderColor: theme.tooltipBorder,
            borderWidth: 1
          }
        }
      }
    });
  },

  // 5. Packaging & Utilities Trends Chart
  renderTrendPackagingUtil(canvasId, trends) {
    this.destroyChart(canvasId);
    
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const theme = this.getChartTheme();
    const sortedTrends = [...trends].sort((a, b) => a.month.localeCompare(b.month));
    const labels = sortedTrends.map(t => {
      const parts = t.month.split('-');
      const date = new Date(parts[0], parts[1] - 1);
      return date.toLocaleString('default', { month: 'short', year: '2-digit' });
    });

    this.instances[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Cap Cost (₹)',
            data: sortedTrends.map(t => t.bottleCap),
            borderColor: '#10b981',
            tension: 0.3,
            fill: false
          },
          {
            label: 'Label Cost (₹)',
            data: sortedTrends.map(t => t.label),
            borderColor: '#f59e0b',
            tension: 0.3,
            fill: false
          },
          {
            label: 'Carton (₹)',
            data: sortedTrends.map(t => t.carton),
            borderColor: '#8b5cf6',
            tension: 0.3,
            fill: false
          },
          {
            label: 'Labour Share (₹)',
            data: sortedTrends.map(t => t.labour),
            borderColor: '#ec4899',
            tension: 0.3,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: theme.textColor }
          },
          y: {
            grid: { color: theme.gridColor },
            ticks: {
              color: theme.textColor,
              callback: value => '₹' + value.toFixed(2)
            }
          }
        },
        plugins: {
          legend: {
            labels: { color: theme.textColor }
          },
          tooltip: {
            backgroundColor: theme.tooltipBg,
            titleColor: theme.tooltipColor,
            bodyColor: theme.tooltipColor,
            borderColor: theme.tooltipBorder,
            borderWidth: 1
          }
        }
      }
    });
  },

  // 6. What-If Comparison Side-By-Side Chart
  renderWhatIfComparison(canvasId, currentMetrics, simulatedMetrics) {
    this.destroyChart(canvasId);
    
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const theme = this.getChartTheme();

    this.instances[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Cost / Bottle', 'Monthly Rev (k₹)', 'Monthly Profit (k₹)'],
        datasets: [
          {
            label: 'Current Scenario',
            data: [
              currentMetrics.cost,
              currentMetrics.revenue / 1000,
              currentMetrics.profit / 1000
            ],
            backgroundColor: '#64748b',
            borderRadius: 4
          },
          {
            label: 'Simulated Scenario',
            data: [
              simulatedMetrics.cost,
              simulatedMetrics.revenue / 1000,
              simulatedMetrics.profit / 1000
            ],
            backgroundColor: '#2563eb',
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: theme.textColor }
          },
          y: {
            grid: { color: theme.gridColor },
            ticks: {
              color: theme.textColor,
              callback: value => '₹' + value.toFixed(1)
            }
          }
        },
        plugins: {
          legend: {
            labels: { color: theme.textColor }
          },
          tooltip: {
            backgroundColor: theme.tooltipBg,
            titleColor: theme.tooltipColor,
            bodyColor: theme.tooltipColor,
            borderColor: theme.tooltipBorder,
            borderWidth: 1,
            callbacks: {
              label: function(context) {
                const isCost = context.label === 'Cost / Bottle';
                const label = context.dataset.label;
                const value = context.raw;
                if (isCost) {
                  return ` ${label}: ₹${value.toFixed(2)}`;
                } else {
                  return ` ${label}: ₹${(value * 1000).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
                }
              }
            }
          }
        }
      }
    });
  }
};

window.Charts = Charts;
