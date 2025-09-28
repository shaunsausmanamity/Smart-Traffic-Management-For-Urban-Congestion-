document.addEventListener('DOMContentLoaded', () => {
    const incidentsGrid = document.querySelector('.incidents-grid');
    const lastUpdatedElement = document.getElementById('last-updated');
    const refreshBtn = document.querySelector('.refresh-btn');

    // Simulate real-time incident data
    const incidentData = [
        {
            title: 'Multi-vehicle accident',
            description: 'blocking two lanes',
            location: 'I-95 Northbound at Exit 12',
            impact: 'high',
            time: '45min ago',
            status: 'active'
        },
        {
            title: 'Road closure due to construction',
            description: 'expect delays of 20min',
            location: 'Route 1 Southbound',
            impact: 'moderate',
            time: '2 hours ago',
            status: 'active'
        },
        {
            title: 'Disabled vehicle',
            description: 'blocking right lane',
            location: 'I-495 near a rest stop',
            impact: 'low',
            time: '1 hour ago',
            status: 'active'
        },
        {
            title: 'Debris on roadway',
            description: 'at mile marker 35',
            location: 'Route 66 West',
            impact: 'low',
            time: '3 hours ago',
            status: 'active'
        }
    ];

    // Function to create an incident card from data
    const createIncidentCard = (data) => {
        const card = document.createElement('div');
        card.className = `incident-card ${data.status}`;

        card.innerHTML = `
            <h4>${data.title}</h4>
            <p>${data.description}</p>
            <hr>
            <div class="incident-details">
                <span><i class="fas fa-map-marker-alt"></i> ${data.location}</span>
            </div>
            <div class="incident-meta">
                <span class="impact ${data.impact}">Impact: ${data.impact}</span>
                <span class="time">${data.time}</span>
            </div>
        `;

        return card;
    };

    // Function to render all incident data
    const renderIncidentsData = () => {
        incidentsGrid.innerHTML = ''; // Clear existing cards
        incidentData.forEach(data => {
            const card = createIncidentCard(data);
            incidentsGrid.appendChild(card);
        });
    };

    // Function to update the "Last updated" timestamp
    const updateLastUpdatedTime = () => {
        const now = new Date();
        const timeString = now.toLocaleTimeString();
        lastUpdatedElement.textContent = timeString;
    };

    // Initial render and setup
    renderIncidentsData();
    updateLastUpdatedTime();

    // Event listener for the refresh button
    refreshBtn.addEventListener('click', () => {
        console.log('Refreshing incident data...');
        // In a real app, this would fetch new data from an API
        renderIncidentsData();
        updateLastUpdatedTime();
    });
});