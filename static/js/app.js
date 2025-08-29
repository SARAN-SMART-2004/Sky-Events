// Enhanced Astronomical Calendar Application
class AstronomicalCalendar {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.setupAnimations();
        this.loadInitialData();
        // Automatically load today's sky events
        this.loadTodaysEvents();
    }

    initializeElements() {
        this.datePicker = document.getElementById('datePicker');
        this.fetchBtn = document.getElementById('fetchBtn');
        this.statusEl = document.getElementById('status');
        this.tableWrap = document.getElementById('tableWrap');
        this.rowsEl = document.getElementById('rows');
        this.cards = document.querySelectorAll('.card');
        this.mainTitle = document.querySelector('.main-title');
    }

    bindEvents() {
        this.fetchBtn.addEventListener('click', () => this.handleFetchClick());
        this.datePicker.addEventListener('change', () => this.handleDateChange());
        
        // Add keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                this.handleFetchClick();
            }
        });

        // Add intersection observer for scroll animations
        this.setupScrollAnimations();
    }

    setupAnimations() {
        // Add entrance animations to cards
        this.cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }



    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe all cards and other elements
        this.cards.forEach(card => observer.observe(card));
    }

    loadInitialData() {
        // Set today's date as default
        const today = new Date();
        const formattedDate = this.formatDateForInput(today);
        this.datePicker.value = formattedDate;
        
        // Update the current date display
        this.updateCurrentDateDisplay(today);
        
        // Add subtle animation to date picker
        this.datePicker.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.datePicker.style.transition = 'transform 0.3s ease';
            this.datePicker.style.transform = 'scale(1)';
        }, 100);
    }

    async loadTodaysEvents() {
        // Automatically load today's sky events when page loads
        const today = new Date();
        const formattedDate = this.formatDateForInput(today);
        await this.fetchSkyEvents(formattedDate);
    }

    updateCurrentDateDisplay(date) {
        const currentDateElement = document.getElementById('currentDate');
        if (currentDateElement) {
            const month = date.toLocaleDateString('en-US', { month: 'short' });
            const day = date.getDate();
            const year = date.getFullYear();
            currentDateElement.textContent = `${month}. ${day}, ${year}`;
        }
    }

    formatDateForInput(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    handleDateChange() {
        // Add visual feedback when date changes
        this.datePicker.style.transform = 'scale(1.05)';
        setTimeout(() => {
            this.datePicker.style.transform = 'scale(1)';
        }, 150);

        // Update the date display
        const selectedDate = new Date(this.datePicker.value);
        this.updateCurrentDateDisplay(selectedDate);

        // Auto-fetch data when date changes
        this.fetchSkyEvents(this.datePicker.value);
    }

    async handleFetchClick() {
        const dateStr = this.datePicker.value;
        if (!dateStr) {
            this.showNotification('Please select a valid date.', 'error');
            return;
        }

        // Add button loading state
        this.setButtonLoading(true);
        await this.fetchSkyEvents(dateStr);
        this.setButtonLoading(false);
    }

    setButtonLoading(isLoading) {
        if (isLoading) {
            this.fetchBtn.disabled = true;
            this.fetchBtn.querySelector('.button-text').textContent = 'Calculating...';
            this.fetchBtn.style.opacity = '0.7';
        } else {
            this.fetchBtn.disabled = false;
            this.fetchBtn.querySelector('.button-text').textContent = 'Show Sky Events';
            this.fetchBtn.style.opacity = '1';
        }
    }

    async fetchSkyEvents(dateStr) {
        this.setLoading(true);
        
        try {
            const response = await fetch(`/api/sky-events?selected_date=${encodeURIComponent(dateStr)}`);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            const data = await response.json();
            this.displayResults(data);
            
            // Only show notification for manual fetches, not auto-load
            // if (this.datePicker.value === dateStr) {
            //     this.showNotification(`Sky events loaded for ${this.formatDisplayDate(dateStr)}`, 'success');
            // }
            
        } catch (error) {
            console.error('Error fetching sky events:', error);
            this.showError(error.message);
            this.showNotification('Failed to load sky events. Please try again.', 'error');
        } finally {
            this.setLoading(false);
        }
    }

    setLoading(isLoading) {
        if (isLoading) {
            this.statusEl.classList.remove('hidden');
            this.tableWrap.classList.add('hidden');
            
            // Add loading animation
            this.statusEl.style.opacity = '0';
            this.statusEl.style.transform = 'translateY(-10px)';
            
            setTimeout(() => {
                this.statusEl.style.transition = 'all 0.3s ease';
                this.statusEl.style.opacity = '1';
                this.statusEl.style.transform = 'translateY(0)';
            }, 50);
        } else {
            this.statusEl.style.opacity = '0';
            this.statusEl.style.transform = 'translateY(-10px)';
            
            setTimeout(() => {
                this.statusEl.classList.add('hidden');
            }, 300);
        }
    }

    displayResults(data) {
        if (!data.rows || data.rows.length === 0) {
            this.rowsEl.innerHTML = `
                <tr>
                    <td colspan="11" class="no-data">
                        <div class="no-data-content">
                            <span class="no-data-icon">🌌</span>
                            <span>No celestial events found for this date</span>
                        </div>
                    </td>
                </tr>
            `;
        } else {
            this.rowsEl.innerHTML = data.rows.map((row, index) => this.createRowHTML(row, index)).join('');
        }

        // Animate table appearance
        this.tableWrap.classList.remove('hidden');
        this.tableWrap.style.opacity = '0';
        this.tableWrap.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            this.tableWrap.style.transition = 'all 0.5s ease';
            this.tableWrap.style.opacity = '1';
            this.tableWrap.style.transform = 'translateY(0)';
        }, 100);

        // Add row animations
        this.animateTableRows();
    }

    createRowHTML(row, index) {
        const visibleBadge = this.createVisibilityBadge(row.visible);
        const objectIcon = this.getObjectIcon(row.object);
        
        return `
            <tr class="data-row" data-index="${index}">
                <td>
                    <div class="object-info">
                        <span class="object-icon">${objectIcon}</span>
                        <span class="object-name">${row.object}</span>
                    </div>
                </td>
                <td class="time-cell">${this.formatTime(row.rise)}</td>
                <td class="direction-cell">${this.formatDirection(row.rise_dir)}</td>
                <td class="time-cell">${this.formatTime(row.transit)}</td>
                <td class="direction-cell">${this.formatDirection(row.transit_dir)}</td>
                <td class="time-cell">${this.formatTime(row.set)}</td>
                <td class="direction-cell">${this.formatDirection(row.set_dir)}</td>
                <td class="elevation-cell">${this.formatElevation(row.elevation_deg)}</td>
                <td class="azimuth-cell">${this.formatDirection(row.azimuth_dir)}</td>
                <td class="visibility-cell">${visibleBadge}</td>
                <td class="notes-cell">${this.formatNotes(row.notes)}</td>
            </tr>
        `;
    }

    getObjectIcon(objectName) {
        const icons = {
            'Sun': '☀️',
            'Moon': '🌙',
            'Mercury': '☿',
            'Venus': '♀',
            'Mars': '♂',
            'Jupiter': '♃',
            'Saturn': '♄',
            'Uranus': '♅',
            'Neptune': '♆',
            'Pluto': '♇'
        };
        return icons[objectName] || '⭐';
    }

    createVisibilityBadge(visible) {
        if (visible === 'Yes') {
            return 'Yes';
        } else {
            return 'No';
        }
    }

    formatTime(time) {
        return time && time !== 'N/A' ? time : 'N/A';
    }

    formatDirection(direction) {
        return direction && direction !== 'N/A' ? direction : 'N/A';
    }

    formatElevation(elevation) {
        if (!elevation || elevation === 'N/A') return 'N/A';
        return elevation;
    }

    formatNotes(notes) {
        if (!notes || notes === 'N/A') return '';
        return notes;
    }

    animateTableRows() {
        const rows = this.rowsEl.querySelectorAll('.data-row');
        rows.forEach((row, index) => {
            row.style.opacity = '0';
            row.style.transform = 'translateX(-30px) scale(0.95)';
            
            setTimeout(() => {
                row.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
                row.style.opacity = '1';
                row.style.transform = 'translateX(0) scale(1)';
                
                // Add a subtle bounce effect
                setTimeout(() => {
                    row.style.transition = 'transform 0.2s ease';
                    row.style.transform = 'scale(1.02)';
                    setTimeout(() => {
                        row.style.transform = 'scale(1)';
                    }, 200);
                }, 100);
            }, index * 120);
        });
    }

    showError(message) {
        this.rowsEl.innerHTML = `
            <tr>
                <td colspan="11" class="error-cell">
                    <div class="error-content">
                        <span class="error-icon">⚠️</span>
                        <span>Failed to load data: ${message}</span>
                    </div>
                </td>
            </tr>
        `;
        this.tableWrap.classList.remove('hidden');
    }

    formatDisplayDate(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span class="notification-icon">${this.getNotificationIcon(type)}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        // Auto remove after 5 seconds
        setTimeout(() => {
            this.hideNotification(notification);
        }, 5000);

        // Close button functionality
        notification.querySelector('.notification-close').addEventListener('click', () => {
            this.hideNotification(notification);
        });
    }

    getNotificationIcon(type) {
        const icons = {
            'success': '✅',
            'error': '❌',
            'warning': '⚠️',
            'info': 'ℹ️'
        };
        return icons[type] || icons.info;
    }

    hideNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }
}

// Add notification styles
const notificationStyles = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(16, 22, 35, 0.95);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(110, 168, 255, 0.3);
        border-radius: 12px;
        padding: 16px 20px;
        color: #e8f4fd;
        font-size: 0.9rem;
        display: flex;
        align-items: center;
        gap: 12px;
        transform: translateX(400px);
        opacity: 0;
        transition: all 0.3s ease;
        z-index: 1000;
        max-width: 350px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }

    .notification.show {
        transform: translateX(0);
        opacity: 1;
    }

    .notification-success {
        border-color: rgba(0, 229, 168, 0.4);
    }

    .notification-error {
        border-color: rgba(255, 107, 107, 0.4);
    }

    .notification-warning {
        border-color: rgba(255, 193, 7, 0.4);
    }

    .notification-info {
        border-color: rgba(110, 168, 255, 0.4);
    }

    .notification-icon {
        font-size: 1.1rem;
    }

    .notification-message {
        flex: 1;
        line-height: 1.4;
    }

    .notification-close {
        background: none;
        border: none;
        color: #b8c5d6;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: all 0.2s ease;
    }

    .notification-close:hover {
        background: rgba(255, 255, 255, 0.1);
        color: #e8f4fd;
    }

    .no-data-content, .error-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        padding: 40px 20px;
        color: #b8c5d6;
    }

    .no-data-icon, .error-icon {
        font-size: 2rem;
        opacity: 0.7;
    }

    .object-info {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .object-icon {
        font-size: 1.1rem;
    }

    .object-name {
        font-weight: 500;
    }

    .na-text {
        color: #6c757d;
        font-style: italic;
    }

    .time-cell, .direction-cell, .elevation-cell, .azimuth-cell {
        font-family: 'Space Grotesk', monospace;
        font-weight: 500;
    }

    .visibility-cell {
        text-align: center;
    }

    .notes-cell {
        max-width: 200px;
        word-wrap: break-word;
    }

    @media (max-width: 768px) {
        .notification {
            right: 15px;
            left: 15px;
            max-width: none;
            transform: translateY(-100px);
        }
        
        .notification.show {
            transform: translateY(0);
        }
    }
`;

// Inject notification styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AstronomicalCalendar();
});


