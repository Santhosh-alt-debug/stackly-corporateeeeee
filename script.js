// script.js
// UPDATED: Get Started button now redirects to 404 page (data-404 added)
// Social icons moved under footer logo (HTML structure updated)
// All other functionality preserved

(function() {
    "use strict";

    // ===== DOM ELEMENTS =====
    const overlay = document.getElementById('refreshOverlay');
    const logo = document.getElementById('stackly-logo');
    const footerLogo = document.getElementById('footer-stackly-logo');
    const error404Page = document.getElementById('error404Page');
    const mainWebsite = document.getElementById('mainWebsite');
    const backHomeBtn = document.getElementById('backHomeBtn');
    const close404Btn = document.getElementById('close404FullBtn');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('mainNavbar');
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    const navLinksContainer = document.getElementById('navLinks');
    
    // ===== CONTACT MODAL ELEMENTS =====
    const contactModal = document.getElementById('contactModal');
    const modalClose = document.getElementById('modalCloseBtn');
    const getStartedBtn = document.getElementById('getStartedBtn');
    const contactSectionBtn = document.getElementById('contactSectionBtn');
    const contactForm = document.getElementById('contactForm');
    const contactTriggers = document.querySelectorAll('.contact-trigger');
    
    // ===== SERVICE MODAL ELEMENTS =====
    const serviceJumpBtns = document.querySelectorAll('.service-jump');
    const performanceModal = document.getElementById('performanceModal');
    const audienceModal = document.getElementById('audienceModal');
    const marketModal = document.getElementById('marketModal');
    const serviceModalCloses = document.querySelectorAll('.service-modal-close');

    // ===== FORCE NAVBAR VISIBILITY =====
    function enforceNavbarSticky() {
        if (navbar) {
            navbar.style.position = 'sticky';
            navbar.style.top = '0';
            navbar.style.left = '0';
            navbar.style.width = '100%';
            navbar.style.zIndex = '9999';
            navbar.style.visibility = 'visible';
            navbar.style.opacity = '1';
            navbar.style.display = 'flex';
        }
    }
    enforceNavbarSticky();
    window.addEventListener('scroll', enforceNavbarSticky);
    window.addEventListener('resize', enforceNavbarSticky);

    // ===== SHOW 404 PAGE =====
    function show404Page() {
        if (mainWebsite) mainWebsite.style.display = 'none';
        if (error404Page) {
            error404Page.classList.add('active');
            error404Page.setAttribute('aria-hidden', 'false');
        }
        window.history.pushState({ page: '404' }, '404 - Page Not Found', '#404');
    }

    // ===== HIDE 404 PAGE =====
    function hide404Page() {
        if (error404Page) {
            error404Page.classList.remove('active');
            error404Page.setAttribute('aria-hidden', 'true');
        }
        if (mainWebsite) mainWebsite.style.display = 'block';
        if (window.location.hash === '#404') {
            window.history.pushState('', document.title, window.location.pathname);
        }
    }

    // ===== STACKLY LOGO REFRESH =====
    function handleLogoRefresh(e) {
        e.preventDefault();
        e.stopPropagation();
        overlay.classList.add('show-overlay');
        window.location.hash = '';
        const delay = Math.floor(Math.random() * (1500 - 1000 + 1) + 1000);
        setTimeout(function() {
            window.location.href = window.location.pathname + '#home';
            window.location.reload();
        }, delay);
    }

    if (logo) logo.addEventListener('click', handleLogoRefresh);
    if (footerLogo) footerLogo.addEventListener('click', handleLogoRefresh);
    
    if (logo) {
        logo.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleLogoRefresh(e);
            }
        });
    }

    // ===== 404 TRIGGERS =====
    const all404Triggers = document.querySelectorAll('[data-404]');
    all404Triggers.forEach(el => {
        el.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            show404Page();
        });
        
        if (el.tagName === 'BUTTON' || el.classList.contains('social-icon') || el.tagName === 'A') {
            el.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    show404Page();
                }
            });
        }
    });

    // ===== CLOSE 404 PAGE =====
    if (backHomeBtn) {
        backHomeBtn.addEventListener('click', function() {
            hide404Page();
            document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
            window.history.pushState({ page: 'home' }, '', '#home');
        });
    }
    if (close404Btn) {
        close404Btn.addEventListener('click', function() {
            hide404Page();
            document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
            window.history.pushState({ page: 'home' }, '', '#home');
        });
    }

    // ===== HAMBURGER MENU TOGGLE =====
    if (hamburgerMenu && navLinksContainer) {
        hamburgerMenu.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
            const expanded = this.classList.contains('active');
            this.setAttribute('aria-expanded', expanded);
        });
        
        // Close menu when nav link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburgerMenu.classList.remove('active');
                navLinksContainer.classList.remove('active');
                hamburgerMenu.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ===== NAVIGATION BAR BUTTONS - SCROLL TO SECTIONS =====
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.dataset.section;
            if (sectionId) {
                const targetSection = document.getElementById(sectionId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                    window.history.pushState({ page: sectionId }, '', `#${sectionId}`);
                    
                    navLinks.forEach(l => l.classList.remove('active'));
                    this.classList.add('active');
                }
            }
        });
        
        link.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // ===== ACTIVE NAV STATE ON SCROLL =====
    function updateActiveNavOnScroll() {
        const sections = ['home', 'services', 'insights', 'casestudies', 'faq', 'contact'];
        const scrollPosition = window.scrollY + 150;
        
        for (const sectionId of sections) {
            const section = document.getElementById(sectionId);
            if (section) {
                const sectionTop = section.offsetTop;
                const sectionBottom = sectionTop + section.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.dataset.section === sectionId) {
                            link.classList.add('active');
                        }
                    });
                    break;
                }
            }
        }
    }
    
    window.addEventListener('scroll', updateActiveNavOnScroll);

    // ===== CONTACT MODAL FUNCTIONS =====
    function openContactModal() {
        if (contactModal) {
            contactModal.classList.add('active');
            contactModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }
    }
    
    function closeContactModal() {
        if (contactModal) {
            contactModal.classList.remove('active');
            contactModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }
    }
    
    // Open contact modal from Contact section button
    if (contactSectionBtn) {
        contactSectionBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openContactModal();
        });
    }
    
    // Open contact modal from footer solution buttons
    if (contactTriggers) {
        contactTriggers.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                openContactModal();
            });
        });
    }
    
    // Close modal with close button
    if (modalClose) {
        modalClose.addEventListener('click', closeContactModal);
    }
    
    // Close modal when clicking outside
    if (contactModal) {
        contactModal.addEventListener('click', function(e) {
            if (e.target === contactModal) {
                closeContactModal();
            }
        });
    }
    
    // Escape key to close modal
    window.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (contactModal?.classList.contains('active')) {
                closeContactModal();
            }
            // Close service modals
            document.querySelectorAll('.service-modal.active').forEach(modal => {
                modal.classList.remove('active');
                modal.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
            });
        }
    });

    // ===== SERVICE MODAL FUNCTIONS =====
    function openServiceModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }
    }
    
    function closeServiceModal(modal) {
        if (modal) {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }
    }
    
    // Service jump buttons - open respective modals
    serviceJumpBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const service = this.dataset.service;
            if (service === 'performance') {
                openServiceModal('performanceModal');
            } else if (service === 'audience') {
                openServiceModal('audienceModal');
            } else if (service === 'market') {
                openServiceModal('marketModal');
            }
        });
    });
    
    // Close service modals with close buttons
    serviceModalCloses.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.service-modal');
            closeServiceModal(modal);
        });
    });
    
    // Close service modals when clicking outside
    document.querySelectorAll('.service-modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeServiceModal(this);
            }
        });
    });

    // ===== CONTACT FORM VALIDATION =====
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Reset errors
            const errorMessages = document.querySelectorAll('.error-message');
            errorMessages.forEach(el => el.textContent = '');
            const inputs = contactForm.querySelectorAll('input, textarea');
            inputs.forEach(input => input.classList.remove('error'));
            
            let isValid = true;
            const formStatus = document.getElementById('formStatus');
            
            // Name validation
            const name = document.getElementById('name');
            if (!name.value.trim()) {
                document.getElementById('nameError').textContent = 'Name is required';
                name.classList.add('error');
                isValid = false;
            }
            
            // Email validation
            const email = document.getElementById('email');
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim()) {
                document.getElementById('emailError').textContent = 'Email is required';
                email.classList.add('error');
                isValid = false;
            } else if (!emailPattern.test(email.value)) {
                document.getElementById('emailError').textContent = 'Please enter a valid email address';
                email.classList.add('error');
                isValid = false;
            }
            
            // Phone validation (optional but format check)
            const phone = document.getElementById('phone');
            if (phone.value.trim()) {
                const phonePattern = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,5}[-\s\.]?[0-9]{1,5}$/;
                if (!phonePattern.test(phone.value.replace(/\s/g, ''))) {
                    document.getElementById('phoneError').textContent = 'Please enter a valid phone number';
                    phone.classList.add('error');
                    isValid = false;
                }
            }
            
            // Message validation
            const message = document.getElementById('message');
            if (!message.value.trim()) {
                document.getElementById('messageError').textContent = 'Message is required';
                message.classList.add('error');
                isValid = false;
            }
            
            if (isValid) {
                // Simulate form submission
                formStatus.textContent = '✓ Message sent! We\'ll contact you soon.';
                formStatus.style.color = '#059669';
                contactForm.reset();
                
                // Close modal after 2 seconds
                setTimeout(() => {
                    closeContactModal();
                    formStatus.textContent = '';
                }, 2000);
            } else {
                formStatus.textContent = '✗ Please fix the errors above';
                formStatus.style.color = '#E85C4A';
            }
        });
    }

    // ===== ANIMATED COUNTERS =====
    function animateCounter(element, target) {
        let current = 0;
        const increment = Math.ceil(target / 50);
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = current;
            }
        }, 30);
    }

    const heroSection = document.getElementById('home');
    let countersStarted = false;
    
    function checkCountersVisibility() {
        if (countersStarted) return;
        
        const clientsCounter = document.getElementById('clientsCounter');
        const projectsCounter = document.getElementById('projectsCounter');
        const roiCounter = document.getElementById('roiCounter');
        
        if (clientsCounter && projectsCounter && roiCounter && heroSection) {
            const rect = heroSection.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                animateCounter(clientsCounter, 500);
                animateCounter(projectsCounter, 1200);
                animateCounter(roiCounter, 38);
                countersStarted = true;
            }
        }
    }
    
    window.addEventListener('scroll', checkCountersVisibility);
    window.addEventListener('load', checkCountersVisibility);

    // ===== SCROLL TO TOP BUTTON =====
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });
    
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ===== FOOTER QUICK LINKS - REDIRECT TO SECTIONS =====
    const quickLinks = document.querySelectorAll('.quick-link');
    quickLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.dataset.section;
            if (sectionId) {
                const targetSection = document.getElementById(sectionId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                    window.history.pushState({ page: sectionId }, '', `#${sectionId}`);
                    
                    // Update active nav state
                    navLinks.forEach(l => l.classList.remove('active'));
                    const activeNavLink = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
                    if (activeNavLink) activeNavLink.classList.add('active');
                }
            }
        });
    });

    // ===== BROWSER BACK/FORWARD =====
    window.addEventListener('popstate', function(event) {
        const hash = window.location.hash.slice(1);
        
        if (hash === '404') {
            if (mainWebsite) mainWebsite.style.display = 'none';
            if (error404Page) {
                error404Page.classList.add('active');
                error404Page.setAttribute('aria-hidden', 'false');
            }
            return;
        }
        
        if (error404Page) {
            error404Page.classList.remove('active');
            error404Page.setAttribute('aria-hidden', 'true');
        }
        if (mainWebsite) mainWebsite.style.display = 'block';
        
        // Close all modals
        closeContactModal();
        document.querySelectorAll('.service-modal.active').forEach(modal => {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
        });
        document.body.style.overflow = '';

        if (hash) {
            const section = document.getElementById(hash);
            if (section) {
                setTimeout(() => section.scrollIntoView(), 100);
                
                // Update active nav
                navLinks.forEach(l => l.classList.remove('active'));
                const activeNavLink = document.querySelector(`.nav-link[data-section="${hash}"]`);
                if (activeNavLink) activeNavLink.classList.add('active');
            } else {
                document.getElementById('home')?.scrollIntoView();
            }
        } else {
            document.getElementById('home')?.scrollIntoView();
        }
    });

    // ===== INITIAL LOAD =====
    window.addEventListener('load', function() {
        if (error404Page) {
            error404Page.classList.remove('active');
            error404Page.setAttribute('aria-hidden', 'true');
        }
        if (mainWebsite) mainWebsite.style.display = 'block';
        
        const hash = window.location.hash.slice(1);
        if (hash === '404') {
            show404Page();
        } else {
            // Scroll to home on fresh load
            setTimeout(function() {
                document.getElementById('home')?.scrollIntoView({ behavior: 'instant' });
            }, 10);
            
            if (hash) {
                const section = document.getElementById(hash);
                if (section) {
                    setTimeout(() => section.scrollIntoView(), 200);
                    
                    // Update active nav
                    navLinks.forEach(l => l.classList.remove('active'));
                    const activeNavLink = document.querySelector(`.nav-link[data-section="${hash}"]`);
                    if (activeNavLink) activeNavLink.classList.add('active');
                }
            }
        }
        
        enforceNavbarSticky();
        checkCountersVisibility();
        updateActiveNavOnScroll();
        
        // Set initial active nav based on scroll position
        setTimeout(updateActiveNavOnScroll, 300);
    });

    // ===== ESC KEY TO CLOSE 404 =====
    window.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && error404Page?.classList.contains('active')) {
            hide404Page();
            document.getElementById('home')?.scrollIntoView();
        }
    });

    // ===== FIX IMAGE SIZES - Ensure consistent card heights =====
    function equalizeCardHeights() {
        // Process cards
        const processCards = document.querySelectorAll('.process-card');
        let maxHeight = 0;
        processCards.forEach(card => {
            card.style.height = 'auto';
            const height = card.offsetHeight;
            if (height > maxHeight) maxHeight = height;
        });
        if (maxHeight > 0) {
            processCards.forEach(card => card.style.height = `${maxHeight}px`);
        }
        
        // Service cards
        const serviceCards = document.querySelectorAll('.premium-card');
        maxHeight = 0;
        serviceCards.forEach(card => {
            card.style.height = 'auto';
            const height = card.offsetHeight;
            if (height > maxHeight) maxHeight = height;
        });
        if (maxHeight > 0) {
            serviceCards.forEach(card => card.style.height = `${maxHeight}px`);
        }
    }
    
    window.addEventListener('load', equalizeCardHeights);
    window.addEventListener('resize', equalizeCardHeights);

})();