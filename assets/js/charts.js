/* NandX Blue Dashboard — Chart Configurations */

document.addEventListener('DOMContentLoaded', () => {
  if (typeof Chart === 'undefined') return;

  const styles = getComputedStyle(document.documentElement);
  const colorPrimary = styles.getPropertyValue('--color-primary').trim();
  const colorAccent = styles.getPropertyValue('--color-accent').trim();
  const colorInfo = styles.getPropertyValue('--color-info').trim();
  const colorBorder = styles.getPropertyValue('--color-border').trim();
  const colorBorderStrong = styles.getPropertyValue('--color-border-strong').trim();
  const colorMuted = styles.getPropertyValue('--color-text-muted').trim();
  const colorText = styles.getPropertyValue('--color-text').trim();
  const colorSurface = styles.getPropertyValue('--color-surface').trim();
  const fontFamily = styles.getPropertyValue('--font-sans').trim();

  Chart.defaults.font.family = fontFamily;
  Chart.defaults.color = colorMuted;

  const revenueCanvas = document.getElementById('revenueChart');
  if (revenueCanvas) {
    const ctx = revenueCanvas.getContext('2d');
    const datasets = {
      '7d': {
        labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
        revenue: [18.4, 24.1, 21.6, 29.8, 33.2, 27.5, 31.4],
        target: [20, 22, 23, 25, 28, 26, 29]
      },
      '30d': {
        labels: ['Mgg 1', 'Mgg 2', 'Mgg 3', 'Mgg 4'],
        revenue: [142, 168, 159, 194],
        target: [135, 150, 160, 175]
      },
      '1y': {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
        revenue: [92, 108, 115, 128, 136, 149, 142, 161, 172, 168, 185, 204],
        target: [90, 100, 110, 120, 130, 140, 145, 155, 160, 170, 180, 190]
      }
    };

    const revenueChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: datasets['1y'].labels,
        datasets: [
          {
            label: 'Pendapatan (Jt)',
            data: datasets['1y'].revenue,
            borderColor: colorPrimary,
            backgroundColor: 'rgba(37, 99, 235, 0.08)',
            borderWidth: 2.5,
            pointBackgroundColor: colorSurface,
            pointBorderColor: colorPrimary,
            pointBorderWidth: 2,
            pointRadius: 3.5,
            pointHoverRadius: 5.5,
            tension: 0.35,
            fill: true
          },
          {
            label: 'Target (Jt)',
            data: datasets['1y'].target,
            borderColor: colorBorderStrong,
            borderWidth: 1.75,
            borderDash: [5, 5],
            pointRadius: 0,
            pointHoverRadius: 4,
            tension: 0.35,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false
        },
        plugins: {
          legend: {
            display: true,
            position: 'bottom',
            align: 'start',
            labels: {
              boxWidth: 10,
              boxHeight: 10,
              usePointStyle: true,
              pointStyle: 'circle',
              padding: 16,
              color: colorMuted
            }
          },
          tooltip: {
            backgroundColor: colorText,
            padding: 10,
            cornerRadius: 8,
            titleColor: colorSurface,
            bodyColor: colorSurface,
            callbacks: {
              label: (context) => ` ${context.dataset.label}: Rp ${context.parsed.y} jt`
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            border: { display: false }
          },
          y: {
            beginAtZero: true,
            grid: {
              color: colorBorder,
              drawTicks: false
            },
            border: { display: false },
            ticks: {
              padding: 8,
              callback: (value) => `${value} jt`
            }
          }
        }
      }
    });

    const tabButtons = document.querySelectorAll('[data-chart-range]');
    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const range = btn.getAttribute('data-chart-range');
        if (!datasets[range]) return;

        tabButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        revenueChart.data.labels = datasets[range].labels;
        revenueChart.data.datasets[0].data = datasets[range].revenue;
        revenueChart.data.datasets[1].data = datasets[range].target;
        revenueChart.update();
      });
    });
  }

  const trafficCanvas = document.getElementById('trafficChart');
  if (trafficCanvas) {
    new Chart(trafficCanvas.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: ['Website', 'Aplikasi Mobile', 'Marketplace', 'Lainnya'],
        datasets: [
          {
            data: [46, 28, 18, 8],
            backgroundColor: [colorPrimary, colorAccent, colorInfo, colorBorderStrong],
            borderWidth: 2,
            borderColor: colorSurface,
            hoverOffset: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: colorText,
            padding: 10,
            cornerRadius: 8,
            callbacks: {
              label: (context) => ` ${context.label}: ${context.parsed}%`
            }
          }
        }
      }
    });
  }

  const visitorsCanvas = document.getElementById('visitorsChart');
  if (visitorsCanvas) {
    new Chart(visitorsCanvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
        datasets: [
          {
            label: 'Pengunjung Baru',
            data: [1240, 1520, 1380, 1790, 2110, 1860, 1650],
            backgroundColor: colorPrimary,
            borderRadius: 6,
            maxBarThickness: 28
          },
          {
            label: 'Pengunjung Kembali',
            data: [820, 910, 880, 1020, 1180, 1050, 990],
            backgroundColor: colorBorderStrong,
            borderRadius: 6,
            maxBarThickness: 28
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            align: 'start',
            labels: {
              boxWidth: 10,
              boxHeight: 10,
              usePointStyle: true,
              pointStyle: 'circle',
              padding: 16,
              color: colorMuted
            }
          },
          tooltip: {
            backgroundColor: colorText,
            padding: 10,
            cornerRadius: 8
          }
        },
        scales: {
          x: { grid: { display: false }, border: { display: false } },
          y: {
            beginAtZero: true,
            grid: { color: colorBorder, drawTicks: false },
            border: { display: false }
          }
        }
      }
    });
  }

  const deviceCanvas = document.getElementById('deviceChart');
  if (deviceCanvas) {
    new Chart(deviceCanvas.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: ['Desktop', 'Mobile', 'Tablet'],
        datasets: [
          {
            data: [54, 38, 8],
            backgroundColor: [colorPrimary, colorAccent, colorInfo],
            borderWidth: 2,
            borderColor: colorSurface,
            hoverOffset: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: colorText,
            padding: 10,
            cornerRadius: 8,
            callbacks: {
              label: (context) => ` ${context.label}: ${context.parsed}%`
            }
          }
        }
      }
    });
  }
});
