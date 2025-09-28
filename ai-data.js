// Weak AI for generating realistic traffic data
class TrafficAI {
    constructor() {
        this.intersections = [
            { id: 1, name: "FDR Drive & 14th St", baseVolume: 3000, congestionFactor: 0.8 },
            { id: 2, name: "Main St & 5th Ave", baseVolume: 1200, congestionFactor: 0.4 },
            { id: 3, name: "Broadway & Times Square", baseVolume: 2500, congestionFactor: 0.9 },
            { id: 4, name: "3rd Ave & 42nd St", baseVolume: 1800, congestionFactor: 0.6 },
            { id: 5, name: "I-95 & Exit 12", baseVolume: 4000, congestionFactor: 0.7 }
        ];
        
        this.incidentTypes = [
            "Accident", "Roadwork", "Broken Traffic Light", "Weather Hazard", "Special Event"
        ];
        
        this.currentIncidents = [];
        this.trafficData = {};
        this.initializeData();
    }

    initializeData() {
        this.intersections.forEach(intersection => {
            this.trafficData[intersection.id] = this.generateTrafficData(intersection);
        });
        this.generateInitialIncidents();
    }

    generateTrafficData(intersection) {
        const hour = new Date().getHours();
        const timeFactor = this.getTimeFactor(hour);
        const randomFactor = 0.8 + (Math.random() * 0.4);
        
        const volume = Math.floor(intersection.baseVolume * timeFactor * randomFactor);
        const baseSpeed = 50; // km/h
        const congestion = intersection.congestionFactor * timeFactor;
        const speed = Math.floor(baseSpeed * (1 - congestion) * (0.9 + Math.random() * 0.2));
        
        const status = this.determineTrafficStatus(congestion);
        
        return {
            volume: volume,
            speed: speed,
            congestion: congestion,
            status: status,
            timestamp: new Date()
        };
    }

    getTimeFactor(hour) {
        // Peak hours: 7-9 AM and 4-6 PM
        if ((hour >= 7 && hour <= 9) || (hour >= 16 && hour <= 18)) {
            return 1.3; // 30% increase during peak hours
        } else if (hour >= 22 || hour <= 5) {
            return 0.6; // 40% decrease during night
        } else {
            return 1.0; // Normal hours
        }
    }

    determineTrafficStatus(congestion) {
        if (congestion > 0.8) return 'critical';
        if (congestion > 0.6) return 'high';
        if (congestion > 0.4) return 'moderate';
        return 'low';
    }

    generateInitialIncidents() {
        // Always start with at least one incident for demo purposes
        this.currentIncidents.push(this.generateIncident());
        
        // 30% chance of additional incident
        if (Math.random() > 0.7) {
            this.currentIncidents.push(this.generateIncident());
        }
    }

    generateIncident() {
        const type = this.incidentTypes[Math.floor(Math.random() * this.incidentTypes.length)];
        const intersection = this.intersections[Math.floor(Math.random() * this.intersections.length)];
        const severity = ['low', 'moderate', 'high', 'critical'][Math.floor(Math.random() * 4)];
        
        const impactMultipliers = { low: 0.1, moderate: 0.3, high: 0.6, critical: 0.9 };
        const duration = Math.floor(30 + (Math.random() * 180)); // 30min to 3 hours
        
        return {
            id: Date.now() + Math.random(),
            type: type,
            location: intersection.name,
            severity: severity,
            impact: impactMultipliers[severity],
            duration: duration,
            startTime: new Date(),
            description: this.generateIncidentDescription(type, severity),
            status: 'active'
        };
    }

    generateIncidentDescription(type, severity) {
        const descriptions = {
            'Accident': `${severity} severity accident ${this.getAccidentDetails()}`,
            'Roadwork': `Road construction work causing ${severity} delays`,
            'Broken Traffic Light': `Malfunctioning traffic signal - ${severity} impact`,
            'Weather Hazard': `Weather conditions causing ${severity} disruptions`,
            'Special Event': `Special event creating ${severity} traffic conditions`
        };
        return descriptions[type] || `Traffic incident - ${severity} impact`;
    }

    getAccidentDetails() {
        const details = [
            'multiple vehicles involved',
            'vehicle breakdown',
            'minor collision',
            'major collision blocking lanes'
        ];
        return details[Math.floor(Math.random() * details.length)];
    }

    updateTrafficData() {
        this.intersections.forEach(intersection => {
            this.trafficData[intersection.id] = this.generateTrafficData(intersection);
        });
    }

    updateIncidents() {
        // Remove resolved incidents (20% chance per update)
        this.currentIncidents = this.currentIncidents.filter(incident => {
            if (Math.random() > 0.8 && incident.status === 'active') {
                incident.status = 'resolved';
                return false;
            }
            return true;
        });

        // Generate new incidents (15% chance per update)
        if (Math.random() > 0.85) {
            this.currentIncidents.push(this.generateIncident());
        }

        // Update ongoing incidents
        this.currentIncidents.forEach(incident => {
            if (incident.status === 'active') {
                incident.duration -= 5; // Reduce remaining duration
                if (incident.duration <= 0) {
                    incident.status = 'resolved';
                }
            }
        });
    }

    getAnalyticsData() {
        const hours = 24;
        const data = {
            vehicleCount: [],
            averageSpeed: [],
            incidentHistory: this.getIncidentHistory(7) // Last 7 days
        };

        for (let i = 0; i < hours; i++) {
            data.vehicleCount.push({
                hour: i,
                count: Math.floor(1000 + (Math.random() * 3000) * this.getTimeFactor(i))
            });
        }

        for (let i = 0; i < 7; i++) {
            data.averageSpeed.push({
                day: i,
                speed: Math.floor(30 + (Math.random() * 40))
            });
        }

        return data;
    }

    getIncidentHistory(days) {
        const history = {};
        this.incidentTypes.forEach(type => {
            history[type] = Array.from({length: days}, () => Math.floor(Math.random() * 5));
        });
        return history;
    }
}

// Create global AI instance
window.trafficAI = new TrafficAI();