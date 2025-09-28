document.addEventListener('DOMContentLoaded', function() {
    const refreshBtn = document.querySelector('.refresh-btn');
    const lastUpdated = document.getElementById('last-updated');

    function updateTimestamp() {
        lastUpdated.textContent = new Date().toLocaleTimeString();
    }

    function initializeCharts() {
        const analyticsData = window.trafficAI.getAnalyticsData();
        
        // Vehicle Count Chart
        const vehicleCtx = document.getElementById('vehicle-count-chart').getContext('2d');
        new Chart(vehicleCtx, {
            type: 'line',
            data: {
                labels: analyticsData.vehicleCount.map(d => `${d.hour}:00`),
                datasets: [{
                    label: 'Vehicles per Hour',
                    data: analyticsData.vehicleCount.map(d => d.count),
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: { display: false }
                }
            }
        });

        // Average Speed Chart
        const speedCtx = document.getElementById('average-speed-chart').getContext('2d');
        new Chart(speedCtx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Average Speed (km/h)',
                    data: analyticsData.averageSpeed.map(d => d.speed),
                    backgroundColor: '#2ecc71'
                }]
            }
        });

        // Incident Type Chart
        const incidentCtx = document.getElementById('incident-type-chart').getContext('2d');
        new Chart(incidentCtx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(analyticsData.incidentHistory),
                datasets: [{
                    data: Object.values(analyticsData.incidentHistory).map(arr => arr.reduce((a, b) => a + b)),
                    backgroundColor: ['#e74c3c', '#f39c12', '#3498db', '#9b59b6', '#1abc9c']
                }]
            }
        });
    }

    function refreshData() {
        // Reinitialize charts with new data
        initializeCharts();
        updateTimestamp();
    }

    // Initialize
    initializeCharts();
    updateTimestamp();

    // Event listeners
    refreshBtn.addEventListener('click', refreshData);
});