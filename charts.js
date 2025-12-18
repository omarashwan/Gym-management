document.addEventListener("DOMContentLoaded", () => {


  const attendanceChart = document.getElementById('attendanceChart');
  if (attendanceChart) {
    new Chart(attendanceChart, {
      type: 'bar',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
          data: [18, 18, 15, 10, 17, 20, 3],
          backgroundColor: '#ef4444'
        }]
      },
      options: {
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } }
      }
    });
  }

  
  const revenueChart = document.getElementById('revenueChart');
  if (revenueChart) {
    new Chart(revenueChart, {
      type: 'bar',
      data: {
        labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
        datasets: [{
          data: [2500, 3200, 2800, 3900, 4200],
          backgroundColor: '#111827'
        }]
      },
      options: {
        plugins: { legend: { display: false } },
        responsive: true,
maintainAspectRatio: false,

        
        scales: { y: { beginAtZero: true } }
      }
    });
  }

  
 const membershipChart = document.getElementById('membershipChart');

if (membershipChart) {
  new Chart(membershipChart, {
    type: 'pie',
    data: {
      labels: [
        'Basic Monthly',
        'Premium Monthly',
        'Basic Yearly',
        'Premium Yearly'
      ],
      datasets: [{
        data: [70, 10, 10, 10],
        backgroundColor: [
          '#2563eb',
          '#dc2626',
          '#16a34a',
          '#f59e0b'
        ],
        borderWidth: 2,
        borderColor: '#ffffff',
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          position: 'right',
          labels: {
            boxWidth: 14,
            boxHeight: 14,
            padding: 16,
            font: {
              size: 13,
              weight: '500'
            }
          }
        },
        tooltip: {
          callbacks: {
            label: function (ctx) {
              return `${ctx.label}: ${ctx.parsed}%`;
            }
          }
        }
      }
    }
  });
}


const weeklyTrend = document.getElementById('weeklyAttendanceTrend');

if (weeklyTrend) {
  new Chart(weeklyTrend, {
    type: 'scatter',
    data: {
      datasets: [{
        data: [
          { x: 'Mon', y: 45 },
          { x: 'Tue', y: 55 },
          { x: 'Wed', y: 48 },
          { x: 'Thu', y: 60 },
          { x: 'Fri', y: 52 },
          { x: 'Sat', y: 38 },
          { x: 'Sun', y: 30 }
        ],
        backgroundColor: '#111827',
        pointRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          type: 'category',
          grid: { display: false }
        },
        y: {
          beginAtZero: true,
          ticks: { stepSize: 15 }
        }
      }
    }
  });
}



});