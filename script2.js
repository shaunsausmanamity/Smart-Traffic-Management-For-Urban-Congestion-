document.addEventListener('DOMContentLoaded', () => {
    const monitorGrid = document.querySelector('.monitor-grid');
    const lastUpdatedElement = document.getElementById('last-updated');
    const refreshBtn = document.querySelector('.refresh-btn');

    // Simulate real-time data from an API
    const trafficData = [
        {
            location: 'Main St & 5th Ave',
            speed: '35 km/h',
            density: 'Moderate',
            status: 'Normal Flow',
            imageUrl: 'https://via.placeholder.com/600x350?text=Live+Feed+1'
        },
        {
            location: 'FDR Drive & 14th St',
            speed: '12 km/h',
            density: 'High',
            status: 'Critical',
            imageUrl: 'https://via.placeholder.com/600x350?text=Live+Feed+2'
        },
        {
            location: 'Broadway & Times Square',
            speed: '18 km/h',
            density: 'High',
            status: 'Congested',
            imageUrl: 'https://via.placeholder.com/600x350?text=Live+Feed+3'
        },
        {
            location: '3rd Ave & 42nd St',
            speed: '28 km/h',
            density: 'Moderate',
            status: 'Normal Flow',
            imageUrl: 'https://via.placeholder.com/600x350?text=Live+Feed+4'
        }
    ];

    // Function to create a monitor card from data
    const createMonitorCard = (data) => {
        const card = document.createElement('div');
        card.className = 'monitor-card';

        card.innerHTML = `
            <h3>${data.location}</h3>
            <div class="video-feed">
                <img src="${data.imageUrl}" alt="Live traffic camera feed">
            </div>
            <div class="monitor-details">
                <p><strong>Speed:</strong> ${data.speed}</p>
                <p><strong>Density:</strong> ${data.density}</p>
                <p><strong>Status:</strong> ${data.status}</p>
            </div>
        `;

        return card;
    };

    // Function to render all traffic data
    const renderTrafficData = () => {
        monitorGrid.innerHTML = ''; // Clear existing cards
        trafficData.forEach(data => {
            const card = createMonitorCard(data);
            monitorGrid.appendChild(card);
        });
    };

    // Function to update the "Last updated" timestamp
    const updateLastUpdatedTime = () => {
        const now = new Date();
        const timeString = now.toLocaleTimeString();
        lastUpdatedElement.textContent = timeString;
    };

    // Initial render and setup
    renderTrafficData();
    updateLastUpdatedTime();

    // Event listener for the refresh button
    refreshBtn.addEventListener('click', () => {
        // In a real application, this would fetch new data
        console.log('Refreshing traffic data...');
        renderTrafficData();
        updateLastUpdatedTime();
    });
});