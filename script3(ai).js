document.addEventListener('DOMContentLoaded', function() {
    const incidentsGrid = document.querySelector('.incidents-grid');
    const refreshBtn = document.querySelector('.refresh-btn');
    const lastUpdated = document.getElementById('last-updated');

    function updateTimestamp() {
        lastUpdated.textContent = new Date().toLocaleTimeString();
    }

    function generateIncidentCard(incident) {
        return `
            <div class="incident-card ${incident.status}">
                <div class="incident-header">
                    <h4>${incident.type}</h4>
                    <span class="severity-badge ${incident.severity}">${incident.severity}</span>
                </div>
                <p>${incident.description}</p>
                <hr>
                <div class="incident-details">
                    <span><i class="fas fa-map-marker-alt"></i> ${incident.location}</span>
                    <span><i class="fas fa-clock"></i> ${Math.max(0, incident.duration)}min remaining</span>
                </div>
                <div class="incident-meta">
                    <span class="impact ${incident.severity}">${incident.severity} impact</span>
                    <span class="time">${this.formatTimeSince(incident.startTime)}</span>
                </div>
                <div class="incident-actions">
                    <button class="action-btn resolve-btn" data-id="${incident.id}">
                        <i class="fas fa-check"></i> Mark Resolved
                    </button>
                    <button class="action-btn details-btn" data-id="${incident.id}">
                        <i class="fas fa-info-circle"></i> Details
                    </button>
                </div>
            </div>
        `;
    }

    function formatTimeSince(startTime) {
        const diff = Math.floor((new Date() - new Date(startTime)) / 60000); // minutes
        if (diff < 60) return `${diff}min ago`;
        if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
        return `${Math.floor(diff / 1440)}d ago`;
    }

    function renderIncidents() {
        incidentsGrid.innerHTML = '';
        
        if (window.trafficAI.currentIncidents.length === 0) {
            incidentsGrid.innerHTML = `
                <div class="no-incidents">
                    <i class="fas fa-check-circle"></i>
                    <h3>No Active Incidents</h3>
                    <p>All traffic is flowing normally</p>
                </div>
            `;
            return;
        }

        window.trafficAI.currentIncidents.forEach(incident => {
            if (incident.status === 'active') {
                incidentsGrid.innerHTML += generateIncidentCard(incident);
            }
        });

        // Add event listeners to action buttons
        document.querySelectorAll('.resolve-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const incidentId = this.getAttribute('data-id');
                resolveIncident(incidentId);
            });
        });
    }

    function resolveIncident(incidentId) {
        const incident = window.trafficAI.currentIncidents.find(i => i.id == incidentId);
        if (incident) {
            incident.status = 'resolved';
            renderIncidents();
            showNotification(`Incident at ${incident.location} has been resolved.`, 'success');
        }
    }

    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="close-notification">&times;</button>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 5000);
        
        notification.querySelector('.close-notification').addEventListener('click', () => {
            notification.remove();
        });
    }

    function refreshData() {
        window.trafficAI.updateTrafficData();
        window.trafficAI.updateIncidents();
        renderIncidents();
        updateTimestamp();
        showNotification('Traffic data updated successfully', 'info');
    }

    // Initialize
    renderIncidents();
    updateTimestamp();

    // Event listeners
    refreshBtn.addEventListener('click', refreshData);

    // Auto-refresh every 30 seconds
    setInterval(refreshData, 30000);
});