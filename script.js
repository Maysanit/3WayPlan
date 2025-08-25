// Loading Screen
window.addEventListener('load', function() {
    setTimeout(() => {
        document.getElementById('loadingScreen').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('loadingScreen').style.display = 'none';
        }, 500);
    }, 2000);
});

// Tab Functionality
function showTab(tabName) {
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => {
        content.classList.remove('active');
    });
    
    const buttons = document.querySelectorAll('.tab-button');
    buttons.forEach(button => {
        button.classList.remove('active');
    });
    
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
    
    // Save current tab to localStorage
    localStorage.setItem('3way-current-tab', tabName);
}

// Scroll to Top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Progress Bars Animation
window.addEventListener('load', function() {
    setTimeout(() => {
        const progressBars = document.querySelectorAll('.progress-fill');
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        });
    }, 2500);
});

// Task Checkboxes
document.addEventListener('DOMContentLoaded', function() {
    const checkboxes = document.querySelectorAll('.task-checkbox');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const taskItem = this.closest('.task-item');
            if (this.checked) {
                taskItem.style.opacity = '0.6';
                taskItem.style.textDecoration = 'line-through';
                taskItem.style.background = 'rgba(16, 185, 129, 0.1)';
                taskItem.style.borderRadius = '10px';
                taskItem.style.paddingRight = '15px';
                
                // Add completion animation
                taskItem.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    taskItem.style.transform = 'scale(1)';
                }, 150);
            } else {
                taskItem.style.opacity = '1';
                taskItem.style.textDecoration = 'none';
                taskItem.style.background = 'transparent';
                taskItem.style.borderRadius = '0';
                taskItem.style.paddingRight = '0';
            }
        });
    });
});

// Auto-save progress (localStorage)
function saveProgress() {
    const checkboxes = document.querySelectorAll('.task-checkbox');
    const progress = {};
    checkboxes.forEach((checkbox, index) => {
        progress[index] = checkbox.checked;
    });
    localStorage.setItem('3way-progress', JSON.stringify(progress));
    
    // Calculate completion percentage
    const totalTasks = checkboxes.length;
    const completedTasks = Array.from(checkboxes).filter(cb => cb.checked).length;
    const completionRate = Math.round((completedTasks / totalTasks) * 100);
    
    // Update completion indicator if exists
    const completionIndicator = document.getElementById('completion-rate');
    if (completionIndicator) {
        completionIndicator.textContent = completionRate + '%';
    }
}

function loadProgress() {
    const saved = localStorage.getItem('3way-progress');
    if (saved) {
        const progress = JSON.parse(saved);
        const checkboxes = document.querySelectorAll('.task-checkbox');
        checkboxes.forEach((checkbox, index) => {
            if (progress[index]) {
                checkbox.checked = true;
                const taskItem = checkbox.closest('.task-item');
                taskItem.style.opacity = '0.6';
                taskItem.style.textDecoration = 'line-through';
                taskItem.style.background = 'rgba(16, 185, 129, 0.1)';
                taskItem.style.borderRadius = '10px';
                taskItem.style.paddingRight = '15px';
            }
        });
    }
    
    // Load last active tab
    const lastTab = localStorage.getItem('3way-current-tab');
    if (lastTab) {
        const tabButton = document.querySelector(`[onclick="showTab('${lastTab}')"]`);
        if (tabButton) {
            // Remove active from all
            document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
            
            // Activate saved tab
            tabButton.classList.add('active');
            document.getElementById(lastTab).classList.add('active');
        }
    }
}

// Load progress on page load
document.addEventListener('DOMContentLoaded', loadProgress);

// Save progress on checkbox change
document.addEventListener('change', function(e) {
    if (e.target.classList.contains('task-checkbox')) {
        saveProgress();
        
        // Add celebration effect for task completion
        if (e.target.checked) {
            createCelebrationEffect(e.target);
        }
    }
});

// Celebration effect for completed tasks
function createCelebrationEffect(element) {
    const rect = element.getBoundingClientRect();
    const celebration = document.createElement('div');
    celebration.innerHTML = '🎉';
    celebration.style.position = 'fixed';
    celebration.style.left = rect.left + 'px';
    celebration.style.top = rect.top + 'px';
    celebration.style.fontSize = '24px';
    celebration.style.pointerEvents = 'none';
    celebration.style.zIndex = '9999';
    celebration.style.animation = 'celebrate 1s ease-out forwards';
    
    document.body.appendChild(celebration);
    
    setTimeout(() => {
        celebration.remove();
    }, 1000);
}

// Add celebration animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes celebrate {
        0% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: scale(1.5) rotate(180deg);
            opacity: 0.8;
        }
        100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Real-time clock
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleString('ar-SA', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const clockElement = document.getElementById('current-time');
    if (clockElement) {
        clockElement.textContent = timeString;
    }
}

// Update clock every minute
setInterval(updateClock, 60000);
updateClock(); // Initial call

// Smooth scrolling for internal links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + number keys to switch tabs
    if ((e.ctrlKey || e.metaKey) && e.key >= '1' && e.key <= '5') {
        e.preventDefault();
        const tabNames = ['dashboard', 'analysis', 'competitors', 'tasks', 'risks'];
        const tabIndex = parseInt(e.key) - 1;
        if (tabNames[tabIndex]) {
            const button = document.querySelector(`[onclick="showTab('${tabNames[tabIndex]}')"]`);
            if (button) {
                button.click();
            }
        }
    }
    
    // Esc key to scroll to top
    if (e.key === 'Escape') {
        scrollToTop();
    }
});

// Print functionality
function printDashboard() {
    window.print();
}

// Export data functionality
function exportData() {
    const checkboxes = document.querySelectorAll('.task-checkbox');
    const data = {
        exportDate: new Date().toISOString(),
        totalTasks: checkboxes.length,
        completedTasks: Array.from(checkboxes).filter(cb => cb.checked).length,
        tasks: Array.from(checkboxes).map((cb, index) => ({
            id: index,
            text: cb.closest('.task-item').textContent.trim(),
            completed: cb.checked
        }))
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = '3way-progress-' + new Date().toISOString().split('T')[0] + '.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}

// Initialize tooltips and interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Add tooltips to status badges
    const badges = document.querySelectorAll('.status-badge');
    badges.forEach(badge => {
        badge.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.textContent;
            tooltip.style.cssText = `
                position: absolute;
                background: rgba(0,0,0,0.8);
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 12px;
                white-space: nowrap;
                z-index: 1000;
                pointer-events: none;
            `;
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';
        });
        
        badge.addEventListener('mouseleave', function() {
            const tooltip = document.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
});

console.log('🚀 3WAY Strategic Dashboard Loaded Successfully!');
console.log('📊 Use Ctrl+1-5 to navigate between tabs');
console.log('📈 Progress auto-saves to localStorage');
