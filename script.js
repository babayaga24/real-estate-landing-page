// Countdown Timer
function initializeCountdown() {
    // Set countdown to 7 days from now
    const countdownDate = new Date().getTime() + (7 * 24 * 60 * 60 * 1000);
    
    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = countdownDate - now;
        
        if (distance < 0) {
            // Countdown finished
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    };
    
    // Update immediately
    updateCountdown();
    
    // Update every second
    setInterval(updateCountdown, 1000);
}

// Progress Bar
function initializeProgressBar() {
    // Initialize values
    const targetCount = 2500;
    let currentCount = 1247; // Start with some initial interest
    
    // Try to load from localStorage
    const savedCount = localStorage.getItem('interestCount');
    if (savedCount) {
        currentCount = parseInt(savedCount);
    }
    
    const updateProgress = () => {
        const percentage = Math.min((currentCount / targetCount) * 100, 100);
        
        document.getElementById('current-count').textContent = currentCount.toLocaleString('en-IN');
        document.getElementById('target-count').textContent = targetCount.toLocaleString('en-IN');
        document.getElementById('progress-percentage').textContent = Math.floor(percentage) + '%';
        document.getElementById('progress-fill').style.width = percentage + '%';
    };
    
    updateProgress();
    
    // Simulate occasional interest growth (for demo purposes)
    // In production, this would come from your backend
    setInterval(() => {
        // Random chance to add interest (simulating real interest)
        if (Math.random() > 0.95 && currentCount < targetCount) {
            currentCount++;
            localStorage.setItem('interestCount', currentCount);
            updateProgress();
        }
    }, 5000);
    
    // Return function to increment count
    return () => {
        currentCount++;
        localStorage.setItem('interestCount', currentCount);
        updateProgress();
        return currentCount;
    };
}

// Form Submission
function initializeForm() {
    const form = document.getElementById('interest-form');
    const incrementCount = initializeProgressBar();
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        
        // Validate phone number (Indian format)
        const phoneRegex = /^[6-9]\d{9}$/;
        if (!phoneRegex.test(phone.replace(/\D/g, ''))) {
            alert('Please enter a valid 10-digit Indian mobile number');
            return;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Increment interest count
        const newCount = incrementCount();
        
        // Show success message
        const button = form.querySelector('.cta-button');
        const originalText = button.textContent;
        button.textContent = 'Thank You! ✓';
        button.style.background = '#10B981';
        button.style.color = 'white';
        button.disabled = true;
        
        // Reset form
        form.reset();
        
        // In a real application, you would send this data to your backend
        console.log('Interest submitted:', { name, phone, email, timestamp: new Date() });
        
        // Show confirmation message
        setTimeout(() => {
            alert(`Thank you ${name}! Your interest has been registered. You're customer #${newCount.toLocaleString('en-IN')}. We'll notify you when the special price unlocks!`);
        }, 500);
        
        // Reset button after 3 seconds
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            button.style.color = '';
            button.disabled = false;
        }, 3000);
    });
}

// Smooth scroll animation on load
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    const sections = document.querySelectorAll('.mechanism-step, .feature-card');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Phone number formatting
function formatPhoneNumber() {
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) {
            value = value.slice(0, 10);
        }
        e.target.value = value;
    });
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initializeCountdown();
    initializeForm();
    animateOnScroll();
    formatPhoneNumber();
});

// Add some visual feedback for progress bar
document.addEventListener('DOMContentLoaded', () => {
    const progressFill = document.getElementById('progress-fill');
    let lastPercentage = 0;
    
    const checkProgress = () => {
        const currentPercentage = parseFloat(progressFill.style.width) || 0;
        if (currentPercentage !== lastPercentage) {
            // Add a subtle bounce animation when progress changes
            progressFill.style.animation = 'none';
            setTimeout(() => {
                progressFill.style.animation = '';
            }, 10);
            lastPercentage = currentPercentage;
        }
    };
    
    setInterval(checkProgress, 100);
});

