document.addEventListener('DOMContentLoaded', function() {
    const monitorGrid = document.querySelector('.monitor-grid');
    const refreshBtn = document.querySelector('.refresh-btn');
    const lastUpdated = document.getElementById('last-updated');

    function updateTimestamp() {
        lastUpdated.textContent = new Date().toLocaleTimeString();
    }

    function generateTrafficFeed(intersection, data) {
        const statusColors = {
            critical: '#ff4444',
            high: '#ff8800',
            moderate: '#ffbb33',
            low: '#00C851'
        };

        return `
            <div class="camera-feed">
                <div class="feed-header">
                    <h4>${intersection.name}</h4>
                    <span class="traffic-status" style="background: ${statusColors[data.status]}">
                        ${data.status}
                    </span>
                </div>
                <div class="video-placeholder">
                    <i class="fas fa-video"></i>
                    <p>Live Camera Feed</p>
                    <div class="traffic-animation ${data.status}"></div>
                </div>
                <div class="feed-stats">
                    <div class="stat">
                        <i class="fas fa-tachometer-alt"></i>
                        <span>${data.speed} km/h</span>
                    </div>
                    <div class="stat">
                        <i class="fas fa-car"></i>
                        <span>${data.volume.toLocaleString()}/h</span>
                    </div>
                    <div class="stat">
                        <i class="fas fa-clock"></i>
                        <span>${Math.floor(data.congestion * 100)}% congestion</span>
                    </div>
                </div>
                <div class="feed-actions">
                    <button class="action-btn" onclick="adjustSignalTiming(${intersection.id})">
                        <i class="fas fa-traffic-light"></i> Adjust Signals
                    </button>
                    <button class="action-btn" onclick="viewAnalytics(${intersection.id})">
                        <i class="fas fa-chart-bar"></i> Analytics
                    </button>
                </div>
            </div>
        `;
    }

    function renderTrafficFeeds() {
        monitorGrid.innerHTML = '';
        
        window.trafficAI.intersections.forEach(intersection => {
            const data = window.trafficAI.trafficData[intersection.id];
            monitorGrid.innerHTML += generateTrafficFeed(intersection, data);
        });
    }

    function refreshData() {
        window.trafficAI.updateTrafficData();
        renderTrafficFeeds();
        updateTimestamp();
    }

    // Global functions for button actions
    window.adjustSignalTiming = function(intersectionId) {
        alert(`Adjusting signal timing for intersection ${intersectionId}. This feature requires police authorization.`);
    };

    window.viewAnalytics = function(intersectionId) {
        alert(`Showing analytics for intersection ${intersectionId}`);
    };

    // Initialize
    renderTrafficFeeds();
    updateTimestamp();

    // Event listeners
    refreshBtn.addEventListener('click', refreshData);

    // Auto-refresh every 20 seconds
    setInterval(refreshData, 20000);
});