/* =======================================
   PORTFOLIO PERSONAL - ANIMATIONS & INTERACTIONS
======================================= */

document.addEventListener('DOMContentLoaded', function() {

    'use strict';

    /* =======================================
       NAVIGATION MOBILE MENU
    ======================================= */

    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');

            // Animate hamburger to X
            const spans = this.querySelectorAll('span');
            if (this.classList.contains('active')) {
                spans[0].style.backgroundColor = 'var(--text-primary)';
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
                spans[2].style.backgroundColor = 'var(--text-primary)';
            } else {
                spans[0].style.backgroundColor = 'var(--text-secondary)';
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
                spans[2].style.backgroundColor = 'var(--text-secondary)';
            }
        });
    }

    /* =======================================
       DYNAMIC NAVIGATION - Active indicator & Scroll progress
    ======================================= */

    const navLinksItems = document.querySelectorAll('.nav-link');
    const navLinksContainer = document.querySelector('.nav-links');
    const navProgressBar = document.querySelector('.nav-progress-bar');
    const sections = document.querySelectorAll('section[id]');

    // Function to update active indicator position
    function updateActiveIndicator(activeLink) {
        if (!navLinksContainer || !activeLink) return;

        const containerRect = navLinksContainer.getBoundingClientRect();
        const linkRect = activeLink.getBoundingClientRect();
        const left = linkRect.left - containerRect.left + navLinksContainer.scrollLeft - 4;
        const width = linkRect.width;

        navLinksContainer.style.setProperty('--active-left', `${left}px`);
        navLinksContainer.style.setProperty('--active-width', `${width}px`);
    }

    // Initialize CSS custom properties for active indicator
    if (navLinksContainer) {
        navLinksContainer.style.setProperty('--active-left', '4px');
        navLinksContainer.style.setProperty('--active-width', '80px');
    }

    // Update active link on scroll
    function updateActiveNavOnScroll() {
        const scrollY = window.pageYOffset;
        const headerHeight = document.querySelector('.header').offsetHeight;

        // Update scroll progress bar
        if (navProgressBar) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrollY / docHeight) * 100;
            navProgressBar.style.width = `${progress}%`;
        }

        // Find current section
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight - 100;
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        // Update active link
        navLinksItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === currentSection) {
                link.classList.add('active');
                updateActiveIndicator(link);
            }
        });
    }

    // Click handler for nav links
    navLinksItems.forEach(link => {
        link.addEventListener('click', function(e) {
            const target = this.getAttribute('href');
            if (target && target.startsWith('#') && target !== '#') {
                e.preventDefault();

                // Remove active class from all links
                navLinksItems.forEach(l => l.classList.remove('active'));
                // Add active class to clicked link
                this.classList.add('active');
                updateActiveIndicator(this);

                // Close mobile menu if open
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    menuToggle.classList.remove('active');
                }

                // Smooth scroll
                const targetElement = document.querySelector(target);
                if (targetElement) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    history.pushState(null, null, target);
                }
            }
        });
    });

    // Initialize active indicator for first link
    const firstActiveLink = document.querySelector('.nav-link.active');
    if (firstActiveLink) {
        setTimeout(() => updateActiveIndicator(firstActiveLink), 100);
    }

    // Update on scroll
    let navTicking = false;
    window.addEventListener('scroll', function() {
        if (!navTicking) {
            requestAnimationFrame(function() {
                updateActiveNavOnScroll();
                navTicking = false;
            });
            navTicking = true;
        }
    });

    // Update on resize
    window.addEventListener('resize', function() {
        const activeLink = document.querySelector('.nav-link.active');
        if (activeLink) {
            updateActiveIndicator(activeLink);
        }
    });

    /* =======================================
       SECTION ANIMATIONS ON SCROLL
    ======================================= */

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    // Animate section titles
    const sectionTitles = document.querySelectorAll('.section-title');
    const titleObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    sectionTitles.forEach(title => {
        title.style.opacity = '0';
        title.style.transform = 'translateY(30px)';
        title.style.transition = 'all 0.8s ease';
        titleObserver.observe(title);
    });

    // Animate project cards
    const projectCards = document.querySelectorAll('.project-card');
    const cardsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });

    projectCards.forEach(card => {
        cardsObserver.observe(card);
    });

    // Animate skill bars
    const skillItems = document.querySelectorAll('.skill-item');
    const skillsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });

    skillItems.forEach(item => {
        skillsObserver.observe(item);
    });

    /* =======================================
       BACKGROUND ELEMENTS FLOATING ANIMATION
    ======================================= */

    // Dynamic floating shapes with mouse interaction
    const floatingShapes = document.querySelectorAll('.floating-shape');

    if (floatingShapes.length > 0) {
        document.addEventListener('mousemove', function(e) {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.clientY) / 25;

            floatingShapes.forEach((shape, index) => {
                const delay = index * 100;
                shape.style.transform = `translate3d(${xAxis * (index + 1)}px, ${yAxis * (index + 1)}px, 0)`;
            });
        });
    }

    /* =======================================
       TYPING ANIMATION FOR HERO SUBTITLE
    ======================================= */

    const typewriterElement = document.querySelector('.hero-typewriter');

    if (typewriterElement) {
        const texts = [
            'Desenvolvimento de Sistemas | Criador de Experiências Digitais',
            'PHP | HTML | CSS | JavaScript',
            'Inovando com Código de Qualidade',
            'Transformando Ideias em Soluções'
        ];

        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;
        let pauseTime = 2000;

        function typeWriter() {
            const currentText = texts[textIndex];

            if (isDeleting) {
                charIndex -= 1;
                typewriterElement.textContent = currentText.substring(0, charIndex);
                typingSpeed = 50;
            } else {
                charIndex += 1;
                typewriterElement.textContent = currentText.substring(0, charIndex);
                typingSpeed = 100;
            }

            if (!isDeleting && charIndex === currentText.length) {
                typingSpeed = pauseTime;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typingSpeed = 500;
            }

            setTimeout(typeWriter, typingSpeed);
        }

        typeWriter();
    }

    /* =======================================
       SCROLL REVEAL ANIMATION
    ======================================= */

    const scrollRevealElements = document.querySelectorAll('.fade-in');

    const scrollRevealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    scrollRevealElements.forEach(el => {
        scrollRevealObserver.observe(el);
    });

    /* =======================================
       SMOOTH SCROLLING FOR ANCHOR LINKS
       Fixed: Now properly handles mailto: links
    ======================================= */

    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const target = this.getAttribute('href');

            // Only handle internal anchor links (starting with #)
            if (target !== '#' && target.startsWith('#')) {
                e.preventDefault();

                const targetElement = document.querySelector(target);

                if (targetElement) {
                    // Account for fixed header height
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Update URL without scrolling
                    history.pushState(null, null, target);
                }
            }
        });
    });

    /* =======================================
       BACK TO TOP BUTTON
    ======================================= */

    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.setAttribute('aria-label', 'Voltar ao topo');
    document.body.appendChild(backToTopBtn);

    // Style the button
    const style = document.createElement('style');
    style.textContent = `
        .back-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: var(--accent);
            color: var(--bg-dark);
            border: none;
            cursor: pointer;
            font-size: 1.5rem;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: 0 5px 15px rgba(var(--accent-rgb), 0.3);
        }
        .back-to-top.visible {
            opacity: 1;
            visibility: visible;
        }
        .back-to-top:hover {
            background: var(--accent-hover);
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(var(--accent-rgb), 0.4);
        }
        .back-to-top:focus-visible {
            outline: 3px solid var(--accent);
            outline-offset: 2px;
        }
    `;
    document.head.appendChild(style);

    // Show/hide button on scroll
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        // Scroll to top on click
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* =======================================
       CONTACT FORM SUBMISSION - Fixed
       (No form exists now, but keeping for potential future use)
    ======================================= */

    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            // Show loading state
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;

            // Simulate form submission
            setTimeout(() => {
                submitBtn.textContent = '✓ Enviado!';
                submitBtn.style.background = '#28a745';
                submitBtn.style.boxShadow = '0 4px 20px rgba(40, 167, 69, 0.3)';

                // Reset after 3 seconds
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    submitBtn.style.boxShadow = '';
                    this.reset();
                }, 2000);
            }, 1500);
        });
    }

    /* =======================================
       PARALLAX EFFECT ON HEADER
    ======================================= */

    const header = document.querySelector('.header');

    if (header) {
        window.addEventListener('scroll', function() {
            const scrollY = window.pageYOffset;

            if (scrollY > 50) {
                header.style.background = 'rgba(var(--bg-primary-rgb), 0.98)';
                header.style.boxShadow = '0 2px 20px rgba(var(--bg-dark-rgb), 0.1)';
            } else {
                header.style.background = 'rgba(var(--bg-primary-rgb), 0.95)';
                header.style.boxShadow = '0 2px 20px rgba(var(--bg-dark-rgb), 0.05)';
            }
        });
    }

    /* =======================================
       RESIZE EVENT HANDLER
    ======================================= */

    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // Re-center floating shapes on resize
            if (floatingShapes.length > 0) {
                floatingShapes.forEach(shape => {
                    shape.style.transform = 'translate3d(0, 0, 0)';
                });
            }
        }, 250);
    });

    /* =======================================
       PERFORMANCE: THROTTLE SCROLL
    ======================================= */

    let ticking = false;

    function updateScrollEffects() {
        // Parallax and other scroll-based effects
        const scrollY = window.pageYOffset;

        // Update background shapes position based on scroll
        const floatingShapes = document.querySelectorAll('.floating-shape');
        floatingShapes.forEach((shape, index) => {
            const speed = 0.5 + (index * 0.1);
            shape.style.transform = `translateY(${scrollY * speed}px)`;
        });

        ticking = false;
    }

    document.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    });

    /* =======================================
       INITIAL ANIMATION TIMELINE
    ======================================= */

    // Staggered animations on load
    const staggeredElements = document.querySelectorAll('.project-card, .fade-in, .skill-item');

    staggeredElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });

    // Add initial animations
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            const elements = heroContent.children;
            Array.from(elements).forEach((el, index) => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(20px)';
                el.style.transition = 'all 0.8s ease';
                setTimeout(() => {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }, 100 * (index + 1));
            });
        }
    }, 500);

    /* =======================================
       SENAI LOGO ANIMATION
    ======================================= */

    const senaiLogo = document.querySelector('.senai-logo');
    if (senaiLogo) {
        // Trigger entrance animation on load
        if (senaiLogo.complete) {
            senaiLogo.classList.add('loaded');
        } else {
            senaiLogo.addEventListener('load', function() {
                this.classList.add('loaded');
            });
        }
    }

    /* =======================================
       IMAGE LOADING - Lazy load fallback
    ======================================= */

    // Handle images that fail to load (placeholder images)
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        img.addEventListener('error', function() {
            // Create a placeholder using SVG
            this.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"%3E%3Crect fill="%23a39b8b" width="400" height="300"/%3E%3Ctext x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="16" fill="%2307020d"%3EImagem n%C3%A3o encontrada%3C/text%3E%3C/svg%3E';
            this.alt = 'Imagem não disponível';
        });
    });

    /* =======================================
       KEYBOARD NAVIGATION SUPPORT
    ======================================= */

    // Ensure all interactive elements are keyboard accessible
    document.querySelectorAll('.social-btn, .project-link, .btn, .nav-link').forEach(el => {
        if (!el.hasAttribute('tabindex') && el.tagName !== 'A' && el.tagName !== 'BUTTON') {
            el.setAttribute('tabindex', '0');
        }

        // Add keyboard support for custom buttons (skip standard links like mailto:)
        if (el.tagName !== 'A' && el.tagName !== 'BUTTON') {
            el.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.click();
                }
            });
        } else if (el.tagName === 'A' && el.getAttribute('href') && (el.getAttribute('href').startsWith('mailto:') || el.getAttribute('href').includes('mail.google.com'))) {
            // Gmail compose links open directly in new tab with pre-filled message
        }
    });

});

/* =======================================
   UTILITY FUNCTIONS
======================================= */

// Debounce function for scroll events
function debounce(func, wait, immediate) {
    var timeout;
    return function() {
        var context = this, args = arguments;
        var later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        var callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Smooth scroll to element
function smoothScrollTo(element) {
    const targetPosition = element.offsetTop - 80;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 800;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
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

/* =======================================
   WINDOW LOAD EVENTS
======================================= */

window.addEventListener('load', function() {
    // Preloader
    const preloader = document.createElement('div');
    preloader.id = 'preloader';
    preloader.innerHTML = `
        <div class="loader"></div>
    `;

    const loaderStyle = document.createElement('style');
    loaderStyle.textContent = `
        #preloader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: var(--bg-primary);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
        }
        .loader {
            width: 50px;
            height: 50px;
            border: 4px solid var(--border-color);
            border-top-color: var(--accent);
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(loaderStyle);
    document.body.appendChild(preloader);

    // Remove preloader after delay
    setTimeout(() => {
        const loader = document.getElementById('preloader');
        if (loader) {
            loader.style.opacity = '0';
            loader.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                loader.remove();
            }, 500);
        }
    }, 1000);
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { debounce, smoothScrollTo };
}