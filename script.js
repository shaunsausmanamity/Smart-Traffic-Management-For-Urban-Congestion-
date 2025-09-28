document.addEventListener('DOMContentLoaded', () => {
    const loginModal = document.getElementById('login-modal');
    const loginForm = document.getElementById('login-form');
    const mainContent = document.querySelector('.main-content');
    const sidebar = document.querySelector('.sidebar');
    const userNameElement = document.getElementById('user-name');
    const userRoleElement = document.getElementById('user-role');
    const logoutBtn = document.getElementById('logout-btn');
    const trafficSignalsLink = document.getElementById('traffic-signals-link');
    const trafficSignalsPopup = document.getElementById('traffic-signals-popup');
    const closePopupBtn = trafficSignalsPopup.querySelector('.close-btn');

    // Show login modal on page load
    loginModal.style.display = 'flex';
    setTimeout(() => {
        loginModal.querySelector('.modal-content').classList.add('active');
    }, 10);

    // Login form submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Simulate user authentication
        if (username === 'police' && password === '123') {
            // Police user login
            userNameElement.textContent = 'Officer J. Smith';
            userRoleElement.textContent = 'Police Officer';
            loginModal.style.display = 'none';
            mainContent.style.opacity = '1';
            sidebar.style.opacity = '1';
            sidebar.style.pointerEvents = 'auto';
            mainContent.style.pointerEvents = 'auto';

            // Show traffic signals link for police
            trafficSignalsLink.style.display = 'list-item';
        } else if (username === 'admin' && password === 'admin') {
            // Admin user login
            userNameElement.textContent = 'A. Miller';
            userRoleElement.textContent = 'System Administrator';
            loginModal.style.display = 'none';
            mainContent.style.opacity = '1';
            sidebar.style.opacity = '1';
            sidebar.style.pointerEvents = 'auto';
            mainContent.style.pointerEvents = 'auto';

            // Hide traffic signals link for non-police
            trafficSignalsLink.style.display = 'none';
        } else {
            alert('Invalid username or password.');
        }
    });

    // Traffic Signal link click handler
    trafficSignalsLink.addEventListener('click', () => {
        if (userRoleElement.textContent === 'Police Officer') {
            trafficSignalsPopup.style.display = 'flex';
            setTimeout(() => {
                trafficSignalsPopup.querySelector('.popup-content').classList.add('active');
            }, 10);
        } else {
            alert('Access denied. This feature is for police officers only.');
        }
    });

    // Close pop-up button handler
    closePopupBtn.addEventListener('click', () => {
        trafficSignalsPopup.querySelector('.popup-content').classList.remove('active');
        setTimeout(() => {
            trafficSignalsPopup.style.display = 'none';
        }, 300); // Match transition duration
    });
    
    // Logout functionality
    logoutBtn.addEventListener('click', () => {
        // Reset user info and show login modal
        userNameElement.textContent = 'Traffic Control';
        userRoleElement.textContent = 'System Administrator';
        mainContent.style.opacity = '0';
        sidebar.style.opacity = '0';
        mainContent.style.pointerEvents = 'none';
        sidebar.style.pointerEvents = 'none';
        trafficSignalsLink.style.display = 'list-item'; // Default state
        loginModal.style.display = 'flex';
        setTimeout(() => {
            loginModal.querySelector('.modal-content').classList.add('active');
        }, 10);
        loginForm.reset();
    });

    // Dummy data updates for stats
    const refreshBtn = document.querySelector('.refresh-btn');
    const lastUpdatedSpan = document.querySelector('.header-info small');
    
    function updateLastUpdatedTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString();
        lastUpdatedSpan.textContent = `Last updated: ${timeString}`;
    }

    refreshBtn.addEventListener('click', () => {
        updateLastUpdatedTime();
    });
    updateLastUpdatedTime();
});