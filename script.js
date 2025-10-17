
// Utility Functions
const showToast = (message, type = 'info') => {
    const toast = document.querySelector('[data-testid="toast-notification"]');
    if (!toast) return;

    // Set message and style based on type
    toast.textContent = message;
    toast.className = 'toast';
    
    switch (type) {
        case 'success':
            toast.style.background = '#10b981';
            break;
        case 'error':
            toast.style.background = '#ef4444';
            break;
        case 'warning':
            toast.style.background = '#f59e0b';
            break;
        default:
            toast.style.background = '#1e293b';
    }

    // Show toast
    toast.classList.add('show');

    // Hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
};

// Event Handlers
const handleContact = () => {
    const email = 'ogagospel9@gmail.com';
    
    // Copy email to clipboard
    navigator.clipboard.writeText(email).then(() => {
        showToast('Email copied to clipboard!', 'success');
    }).catch(() => {
        // Fallback: Open mail client
        window.location.href = `mailto:${email}`;
    });
};

const viewProjects = () => {
    const githubUrl = 'https://github.com/Devstein1365';
    
    // Open GitHub in new tab
    window.open(githubUrl, '_blank', 'noopener,noreferrer');
    
    showToast('Opening GitHub profile...', 'info');
};

const toggleFocus = () => {
    const content = document.querySelector('[data-testid="dynamic-content"]');
    const button = document.querySelector('[data-testid="toggle-btn"]');
    
    if (!content || !button) return;

    const isExpanded = content.getAttribute('data-expanded') === 'true';
    
    if (isExpanded) {
        content.textContent = 'Currently enhancing backend development skills and exploring API testing with Thunder Client.';
        button.textContent = 'Show More';
        content.setAttribute('data-expanded', 'false');
    } else {
        content.textContent = 'Currently working on backend development with Node.js/Express, building RESTful APIs, and improving testing workflows with Postman and Thunder Client. Actively participating in the HNG internship to enhance full-stack development capabilities.';
        button.textContent = 'Show Less';
        content.setAttribute('data-expanded', 'true');
    }
    
    showToggleState(!isExpanded);
};

const showToggleState = (isExpanded) => {
    const message = isExpanded ? 'More details shown' : 'Details minimized';
    showToast(message, 'info');
};

// Initialize profile card
const initializeProfileCard = () => {
    console.log('Profile card initialized for Oga Gospel Oligwu');
    
    // Set initial state for dynamic content
    const content = document.querySelector('[data-testid="dynamic-content"]');
    if (content) {
        content.setAttribute('data-expanded', 'false');
    }
    
    // Add loading animation to skills
    const skills = document.querySelectorAll('[data-testid^="skill-"]');
    skills.forEach((skill, index) => {
        skill.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Initialize accessibility features
    initializeAccessibility();
};

// Accessibility features
const initializeAccessibility = () => {
    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const toast = document.querySelector('[data-testid="toast-notification"]');
            if (toast && toast.classList.contains('show')) {
                toast.classList.remove('show');
            }
        }
    });
    
    // Add screen reader announcements
    const announceToScreenReader = (message) => {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        document.body.appendChild(announcement);
        
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    };
    
    // Make global for use in other functions
    window.announceToScreenReader = announceToScreenReader;
};

// Enhanced skill tags interaction
const enhanceSkillsInteraction = () => {
    const skills = document.querySelectorAll('[data-testid^="skill-"]');
    
    skills.forEach(skill => {
        skill.addEventListener('click', () => {
            const skillName = skill.textContent;
            showToast(`Skill: ${skillName}`, 'info');
        });
        
        // Add focus style for keyboard navigation
        skill.setAttribute('tabindex', '0');
    });
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeProfileCard();
    enhanceSkillsInteraction();
    
    // Add loading state
    const body = document.querySelector('[data-testid="page-body"]');
    if (body) {
        body.style.opacity = '0';
        setTimeout(() => {
            body.style.transition = 'opacity 0.3s ease';
            body.style.opacity = '1';
        }, 100);
    }
});

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        handleContact,
        viewProjects,
        toggleFocus,
        showToast
    };
}