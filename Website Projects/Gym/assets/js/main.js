// ============ UTILITY FUNCTIONS ============

/**
 * Utility to add/remove classes
 */
const addClass = (el, className) => el.classList.add(className);
const removeClass = (el, className) => el.classList.remove(className);
const hasClass = (el, className) => el.classList.contains(className);
const toggleClass = (el, className) => el.classList.toggle(className);

/**
 * Get all elements with a selector
 */
const queryAll = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));

// ============ NAVIGATION ============

const navToggle = document.getElementById('navToggle');
const navList = document.getElementById('navList');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        toggleClass(navList, 'is-open');
    });

    // Close nav when a link is clicked
    queryAll('.nav__list a').forEach(link => {
        link.addEventListener('click', () => {
            removeClass(navList, 'is-open');
        });
    });
}

// ============ MOBILE STICKY CTA ============

const mobileStickyBar = document.getElementById('mobileStickyBar');
const heroSection = document.querySelector('.hero');

if (mobileStickyBar && heroSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Show sticky bar after hero is out of view
            if (!entry.isIntersecting) {
                addClass(mobileStickyBar, 'is-active');
            } else {
                removeClass(mobileStickyBar, 'is-active');
            }
        });
    }, {
        threshold: 0
    });

    observer.observe(heroSection);
}

// ============ SCROLL ANIMATIONS - FADE IN UP ============

const fadeElements = queryAll('.fade-in-up');

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            addClass(entry.target, 'is-visible');
            scrollObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

fadeElements.forEach(el => {
    scrollObserver.observe(el);
});

// ============ FLOATING WHATSAPP BUTTON ============

const floatingWhatsapp = document.getElementById('floatingWhatsapp');

if (floatingWhatsapp) {
    const whatsappNumber = '+919136600406';
    const whatsappMessage = encodeURIComponent('Hi! I\'m interested in learning more about R FITNESS OLD SCHOOL. Can you help me?');
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${whatsappMessage}`;

    floatingWhatsapp.addEventListener('click', () => {
        window.open(whatsappUrl, '_blank');
    });
}

// ============ ALL CTA BUTTONS ============

// Book Free Assessment / Join Now buttons
const ctaButtons = queryAll('.btn--primary, .btn--whatsapp-solid');

ctaButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const text = btn.textContent.toLowerCase();

        if (text.includes('whatsapp') || text.includes('chat')) {
            const whatsappNumber = '+919136600406';
            const whatsappMessage = encodeURIComponent('Hi! I\'m interested in joining R FITNESS OLD SCHOOL. Can we discuss the membership options?');
            const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${whatsappMessage}`;
            window.open(whatsappUrl, '_blank');
        } else if (text.includes('join') || text.includes('assessment') || text.includes('claim')) {
            // Scroll to join form or show modal
            handleJoinAction();
        }
    });
});

/**
 * Handle join actions - can be enhanced with form modal
 */
function handleJoinAction() {
    const joinSection = document.querySelector('.final-cta');
    if (joinSection) {
        joinSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// ============ SMOOTH SCROLL FOR ANCHOR LINKS ============

document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
        const href = e.target.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }
});

// ============ HEADER SCROLL BEHAVIOR ============

const header = document.getElementById('header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 50) {
        // Add shadow or styling when scrolled
        header.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)';
    } else {
        header.style.boxShadow = 'none';
    }

    lastScrollTop = scrollTop;
});

// ============ CAROUSEL / HORIZONTAL SCROLL ============

const classesCarousel = document.getElementById('classesCarousel');

if (classesCarousel) {
    let isDown = false;
    let startX;
    let scrollLeft;

    classesCarousel.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - classesCarousel.offsetLeft;
        scrollLeft = classesCarousel.scrollLeft;
    });

    classesCarousel.addEventListener('mouseleave', () => {
        isDown = false;
    });

    classesCarousel.addEventListener('mouseup', () => {
        isDown = false;
    });

    classesCarousel.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - classesCarousel.offsetLeft;
        const walk = (x - startX) * 1;
        classesCarousel.scrollLeft = scrollLeft - walk;
    });

    // Touch support for mobile
    classesCarousel.addEventListener('touchstart', (e) => {
        isDown = true;
        startX = e.touches[0].pageX - classesCarousel.offsetLeft;
        scrollLeft = classesCarousel.scrollLeft;
    });

    classesCarousel.addEventListener('touchend', () => {
        isDown = false;
    });

    classesCarousel.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        const x = e.touches[0].pageX - classesCarousel.offsetLeft;
        const walk = (x - startX) * 1;
        classesCarousel.scrollLeft = scrollLeft - walk;
    });
}

// ============ LAZY LOADING IMAGES ============

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    queryAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ============ FORM INTERACTIONS ============

/**
 * Handle form submissions (if needed)
 */
document.addEventListener('submit', (e) => {
    if (e.target.classList.contains('join-form')) {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted');
    }
});

// ============ ANALYTICS & TRACKING ============

/**
 * Track button clicks for analytics
 */
function trackEvent(eventName, eventData = {}) {
    // Replace with your analytics provider (Google Analytics, Mixpanel, etc.)
    console.log(`Event: ${eventName}`, eventData);
}

// Track CTA clicks
ctaButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('cta_click', {
            text: btn.textContent,
            type: btn.className
        });
    });
});

// ============ ACCESSIBILITY ============

/**
 * Focus management for keyboard navigation
 */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modals/menus
        if (navList) {
            removeClass(navList, 'is-open');
        }
    }
});

// ============ PERFORMANCE ============

/**
 * Defer non-critical scripts
 */
window.addEventListener('load', () => {
    // Any scripts that should run after page load
});


// ============ DEBUG MODE ============

// Uncomment to enable debug logging
// const DEBUG = true;
// if (DEBUG) {
//     console.log('Page initialized');
//     console.log('Fade elements found:', fadeElements.length);
// }
