// ============================================
// Mobile Menu Toggle
// ============================================
(function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (!mobileMenuToggle || !nav) return;
    
    function closeMenu() {
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('active');
    }
    
    function toggleMenu() {
        const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
        mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
        nav.classList.toggle('active');
    }
    
    // Toggle on button click
    mobileMenuToggle.addEventListener('click', toggleMenu);
    
    // Close on nav link click
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && nav.classList.contains('active')) {
            closeMenu();
            mobileMenuToggle.focus();
        }
    });
    
    // Close on outside click
    document.addEventListener('click', function(e) {
        if (!nav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            closeMenu();
        }
    });
})();

// ============================================
// Pricing Toggle
// ============================================
(function() {
    const pricingToggle = document.querySelector('.pricing-toggle');
    const pricingValues = document.querySelectorAll('.pricing-value');
    const pricingPeriods = document.querySelectorAll('.pricing-period');
    const pricingLabels = document.querySelectorAll('.pricing-label[data-period]');
    
    if (!pricingToggle || pricingValues.length === 0) return;
    
    let isYearly = false;
    
    function updateLabels() {
        pricingLabels.forEach(label => {
            const period = label.getAttribute('data-period');
            if ((isYearly && period === 'yearly') || (!isYearly && period === 'monthly')) {
                label.classList.add('active');
            } else {
                label.classList.remove('active');
            }
        });
    }
    
    function animateValue(value, targetPrice) {
        value.style.opacity = '0';
        value.style.transform = 'translateY(-8px)';
        setTimeout(() => {
            value.textContent = targetPrice;
            value.style.opacity = '1';
            value.style.transform = 'translateY(0)';
        }, 200);
    }
    
    function animatePeriod(period, text) {
        period.style.opacity = '0';
        period.style.transform = 'translateY(-4px)';
        setTimeout(() => {
            period.textContent = text;
            period.style.opacity = '1';
            period.style.transform = 'translateY(0)';
        }, 200);
    }
    
    pricingToggle.addEventListener('click', function() {
        isYearly = !isYearly;
        pricingToggle.setAttribute('aria-pressed', isYearly);
        updateLabels();
        
        pricingValues.forEach(value => {
            const monthlyPrice = value.getAttribute('data-monthly');
            const yearlyPrice = value.getAttribute('data-yearly');
            if (monthlyPrice && yearlyPrice) {
                animateValue(value, isYearly ? yearlyPrice : monthlyPrice);
            }
        });
        
        pricingPeriods.forEach(period => {
            animatePeriod(period, isYearly ? '/year' : '/month');
        });
    });
    
    // Initialize
    pricingToggle.setAttribute('aria-pressed', 'false');
    updateLabels();
})();

// ============================================
// Email Form Validation
// ============================================
(function() {
    const ctaForm = document.querySelector('.cta-form');
    const emailInput = document.querySelector('#email');
    const formError = document.querySelector('.form-error');
    
    if (!ctaForm || !emailInput || !formError) return;
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    function validateEmail() {
        const email = emailInput.value.trim();
        
        if (!email) {
            formError.textContent = 'Email is required';
            emailInput.setAttribute('aria-invalid', 'true');
            return false;
        }
        
        if (!emailRegex.test(email)) {
            formError.textContent = 'Please enter a valid email address';
            emailInput.setAttribute('aria-invalid', 'true');
            return false;
        }
        
        formError.textContent = '';
        emailInput.setAttribute('aria-invalid', 'false');
        return true;
    }
    
    function showSuccessMessage() {
        const existingSuccess = ctaForm.parentElement.querySelector('.form-success');
        if (existingSuccess) {
            existingSuccess.remove();
        }
        
        const successMessage = document.createElement('div');
        successMessage.className = 'form-success';
        successMessage.textContent = 'Thank you! Check your email to get started.';
        successMessage.setAttribute('role', 'alert');
        successMessage.setAttribute('aria-live', 'polite');
        successMessage.setAttribute('tabindex', '-1');
        
        ctaForm.parentElement.insertBefore(successMessage, ctaForm.nextSibling);
        successMessage.focus();
        
        setTimeout(() => {
            successMessage.style.opacity = '0';
            successMessage.style.transition = 'opacity 0.3s ease';
            setTimeout(() => successMessage.remove(), 300);
        }, 5000);
    }
    
    emailInput.addEventListener('input', validateEmail);
    
    ctaForm.addEventListener('submit', function(e) {
        e.preventDefault();
        if (validateEmail()) {
            showSuccessMessage();
            emailInput.value = '';
            formError.textContent = '';
        }
    });
})();

// ============================================
// Footer Year Update
// ============================================
(function() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
})();

// ============================================
// Smooth Scroll for Anchor Links
// ============================================
(function() {
    function closeMobileMenu() {
        const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
        const nav = document.querySelector('.nav');
        if (mobileMenuToggle && nav && nav.classList.contains('active')) {
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            nav.classList.remove('active');
        }
    }
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                closeMobileMenu();
            }
        });
    });
})();

// ============================================
// Scroll Reveal Animation
// ============================================
(function() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
        document.querySelectorAll('.reveal').forEach(el => {
            el.classList.add('is-visible');
        });
        return;
    }
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
})();
