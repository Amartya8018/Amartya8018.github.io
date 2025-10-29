// ==========================================
// PORTFOLIO WEBSITE - VANILLA JAVASCRIPT
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // NAVIGATION FUNCTIONALITY
    // ==========================================
    
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.content-section');
    
    /**
     * Show specific section and update navigation
     * @param {string} sectionId - ID of section to show
     */
    function showSection(sectionId) {
        // Remove active class from all sections
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Remove active class from all nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to target section
        const targetSection = document.querySelector(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        // Add active class to corresponding nav link
        const activeLink = document.querySelector(`.nav-link[data-section="${sectionId.substring(1)}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
    
    /**
     * Handle navigation click events
     */
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const sectionId = this.getAttribute('href');
            showSection(sectionId);
            
            // Update URL without page reload
            if (history.pushState) {
                history.pushState(null, null, sectionId);
            }
        });
    });
    
    /**
     * Handle browser back/forward buttons
     */
    window.addEventListener('popstate', function() {
        const hash = window.location.hash || '#about';
        showSection(hash);
    });
    
    /**
     * Initialize - Show section based on URL hash
     */
    const initialHash = window.location.hash || '#about';
    showSection(initialHash);
    
    
    // ==========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ==========================================
    
    /**
     * Smooth scroll to target element
     * @param {Element} target - Target element to scroll to
     */
    function smoothScrollTo(target) {
        if (!target) return;
        
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 800;
        let start = null;
        
        function animation(currentTime) {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const run = ease(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }
        
        function ease(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t + b;
            t--;
            return -c / 2 * (t * (t - 2) - 1) + b;
        }
        
        requestAnimationFrame(animation);
    }
    
    
    // ==========================================
    // INTERSECTION OBSERVER FOR SCROLL EFFECTS
    // ==========================================
    
    /**
     * Observe elements and add animations when in viewport
     */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all cards
    const cards = document.querySelectorAll('.experience-card, .project-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    
    // ==========================================
    // HOVER EFFECTS FOR INTERACTIVE ELEMENTS
    // ==========================================
    
    /**
     * Add enhanced hover effects to cards
     */
    const experienceCards = document.querySelectorAll('.experience-card');
    const projectCards = document.querySelectorAll('.project-card');
    
    [...experienceCards, ...projectCards].forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
    
    
    // ==========================================
    // EXTERNAL LINK HANDLING
    // ==========================================
    
    /**
     * Add security attributes to external links
     */
    const externalLinks = document.querySelectorAll('a[href^="http"]');
    externalLinks.forEach(link => {
        if (!link.hasAttribute('target')) {
            link.setAttribute('target', '_blank');
        }
        if (!link.hasAttribute('rel')) {
            link.setAttribute('rel', 'noopener noreferrer');
        }
    });
    
    
    // ==========================================
    // KEYBOARD NAVIGATION ENHANCEMENT
    // ==========================================
    
    /**
     * Allow keyboard navigation between sections
     */
    document.addEventListener('keydown', function(e) {
        // Don't interfere with form inputs
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            return;
        }
        
        const currentSection = document.querySelector('.content-section.active');
        const currentIndex = Array.from(sections).indexOf(currentSection);
        
        // Arrow key navigation
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            const nextIndex = (currentIndex + 1) % sections.length;
            const nextSectionId = '#' + sections[nextIndex].id;
            showSection(nextSectionId);
            history.pushState(null, null, nextSectionId);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const prevIndex = (currentIndex - 1 + sections.length) % sections.length;
            const prevSectionId = '#' + sections[prevIndex].id;
            showSection(prevSectionId);
            history.pushState(null, null, prevSectionId);
        }
    });
    
    
    // ==========================================
    // CONSOLE MESSAGE (OPTIONAL)
    // ==========================================
    
    console.log('%c👋 Hello! ', 'font-size: 20px; font-weight: bold; color: #64ffda; background: #0a192f; padding: 10px;');
    console.log('%cThanks for checking out my portfolio!', 'font-size: 14px; color: #8892b0;');
    console.log('%cBuilt with vanilla HTML, CSS, and JavaScript', 'font-size: 12px; color: #64ffda;');
    
});


// ==========================================
// PAGE LOAD PERFORMANCE
// ==========================================

/**
 * Log page load time (optional - for development)
 */
window.addEventListener('load', function() {
    const loadTime = window.performance.timing.domContentLoadedEventEnd - window.performance.timing.navigationStart;
    console.log('Page loaded in ' + loadTime + 'ms');
});
