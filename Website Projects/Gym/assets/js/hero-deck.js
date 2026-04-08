/**
 * HeroDeck - Cinematic portrait video carousel
 * Auto-advances through portrait video clips with smooth animations
 * Includes touch swipe, keyboard navigation, and mobile responsiveness
 */

class HeroDeck {
    constructor(config = {}) {
        this.config = {
            deckSelector: '#videoDeck',
            cardSelector: '.hero__card',
            ambientSelector: '.hero__ambient-video',
            progressSelector: '.hero__progress-bar',
            autoplayDuration: 4000,
            swipeThreshold: 50,
            velocityThreshold: 0.5,
            ...config
        };

        this.deck = null;
        this.cards = [];
        this.ambient = null;
        this.progressBars = [];
        this.activeIndex = 0;
        this.isAutoplayActive = true;
        this.isVisible = true;
        this.autoplayTimeout = null;
        this.progressAnimationFrame = null;
        this.progressStartTime = null;

        // Touch tracking
        this.touchStartX = 0;
        this.touchStartTime = 0;
        this.isSwiping = false;

        this.init();
    }

    /**
     * Initialize the carousel
     */
    init() {
        this._bindElements();
        if (!this.deck || this.cards.length === 0) {
            console.warn('HeroDeck: Required elements not found');
            return;
        }

        this._buildCards();
        this._syncAmbient();
        this._attachEvents();
        this._setupIntersectionObserver();
        this._contentEntranceAnimation();

        // Go to first card and start autoplay
        this.goTo(0);
        this._startAutoplay();
    }

    /**
     * Bind DOM elements
     */
    _bindElements() {
        this.deck = document.querySelector(this.config.deckSelector);
        this.cards = Array.from(document.querySelectorAll(this.config.cardSelector));
        this.ambient = document.querySelector(this.config.ambientSelector);
        this.progressBars = Array.from(document.querySelectorAll(this.config.progressSelector));
    }

    /**
     * Initialize card positions (data-position attributes)
     */
    _buildCards() {
        this.cards.forEach((card, index) => {
            card.setAttribute('data-position', index);
            card.setAttribute('id', `hero-card-${index}`);
        });
    }

    /**
     * Sync ambient video with first card
     */
    _syncAmbient() {
        if (!this.ambient || !this.cards[0]) return;
        const firstVideo = this.cards[0].querySelector('video');
        if (firstVideo) {
            this.ambient.src = firstVideo.querySelector('source')?.src || '';
        }
    }

    /**
     * Calculate data-position values based on active index
     */
    _getPositions(activeIndex) {
        const totalCards = this.cards.length;
        const positions = {};

        this.cards.forEach((card, index) => {
            const distance = index - activeIndex;
            // Wrapping logic for circular carousel
            let position = distance;
            if (distance > totalCards / 2) {
                position = distance - totalCards;
            } else if (distance < -totalCards / 2) {
                position = distance + totalCards;
            }
            positions[index] = position;
        });

        return positions;
    }

    /**
     * Update card positions (data-position attributes)
     */
    _setPositions(activeIndex) {
        const positions = this._getPositions(activeIndex);

        this.cards.forEach((card, index) => {
            const position = positions[index];
            card.setAttribute('data-position', position);
        });
    }

    /**
     * Update progress bars (aria-selected and is-active classes)
     */
    _updateProgressBars(activeIndex) {
        this.progressBars.forEach((bar, index) => {
            const isActive = index === activeIndex;
            bar.setAttribute('aria-selected', isActive);

            if (isActive) {
                bar.classList.add('is-active');
            } else {
                bar.classList.remove('is-active');
            }
        });
    }

    /**
     * Update ARIA attributes for accessibility
     */
    _updateARIA(activeIndex) {
        this.deck.setAttribute('aria-label', `Showing video ${activeIndex + 1} of ${this.cards.length}`);
    }

    /**
     * Pause all videos
     */
    _pauseAll() {
        this.cards.forEach(card => {
            const video = card.querySelector('video');
            if (video) {
                video.pause();
            }
        });
    }

    /**
     * Play active video
     */
    _playActive() {
        const activeCard = this.cards[this.activeIndex];
        if (!activeCard) return;

        const video = activeCard.querySelector('video');
        if (video) {
            // Wrapped in promise to handle autoplay restrictions
            const playPromise = video.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    // Autoplay blocked - that's ok, user will tap to play
                    console.debug('Autoplay blocked:', error);
                });
            }
        }
    }

    /**
     * Update ambient video to match active card
     */
    _setAmbient(activeIndex) {
        if (!this.ambient) return;

        const activeCard = this.cards[activeIndex];
        if (!activeCard) return;

        const sourceEl = activeCard.querySelector('source');
        if (sourceEl) {
            // Fade transition
            this.ambient.style.opacity = '0';
            this.ambient.src = sourceEl.src;

            // Trigger a re-layout and then fade back in
            setTimeout(() => {
                this.ambient.style.opacity = '1';
            }, 50);
        }
    }

    /**
     * Preload adjacent cards to reduce loading lag
     */
    _preloadAdjacent(activeIndex) {
        const totalCards = this.cards.length;

        this.cards.forEach((card, index) => {
            const distance = Math.abs(index - activeIndex);
            const video = card.querySelector('video');

            if (video) {
                if (distance <= 1) {
                    // Active and ±1 cards: preload
                    video.preload = 'auto';
                } else {
                    // Others: don't preload
                    video.preload = 'none';
                }
            }
        });
    }

    /**
     * Stop progress animation
     */
    _stopProgress() {
        if (this.progressAnimationFrame) {
            cancelAnimationFrame(this.progressAnimationFrame);
            this.progressAnimationFrame = null;
        }
    }

    /**
     * Start progress bar animation (rAF-based)
     */
    _startProgress() {
        this._stopProgress();
        this.progressStartTime = performance.now();

        const tick = (timestamp) => {
            this._tickProgress(timestamp);
            this.progressAnimationFrame = requestAnimationFrame(tick);
        };

        this.progressAnimationFrame = requestAnimationFrame(tick);
    }

    /**
     * rAF callback: update progress fill width
     */
    _tickProgress(timestamp) {
        if (!this.progressStartTime) return;

        const elapsed = timestamp - this.progressStartTime;
        const progress = Math.min(elapsed / this.config.autoplayDuration, 1);

        const activeFill = this.progressBars[this.activeIndex]?.querySelector('.hero__progress-fill');
        if (activeFill) {
            activeFill.style.width = `${progress * 100}%`;
        }

        // Auto-advance when progress reaches 100%
        if (progress >= 1) {
            this._stopProgress();
            this.next();
        }
    }

    /**
     * Main navigation method - all navigation flows through here
     */
    goTo(index) {
        // Validate index
        if (index < 0 || index >= this.cards.length) return;

        // Stop progress bar
        this._stopProgress();

        // Update active index
        this.activeIndex = index;

        // Update visual states
        this._setPositions(index);
        this._updateProgressBars(index);
        this._updateARIA(index);

        // Update videos
        this._pauseAll();
        this._playActive();

        // Update ambient background
        this._setAmbient(index);

        // Preload adjacent cards
        this._preloadAdjacent(index);

        // Reset and start progress bar
        this.progressBars[index]?.querySelector('.hero__progress-fill')?.style.setProperty('width', '0%');
        if (this.isAutoplayActive && this.isVisible) {
            this._startProgress();
        }
    }

    /**
     * Navigate to next card
     */
    next() {
        const nextIndex = (this.activeIndex + 1) % this.cards.length;
        this.goTo(nextIndex);
    }

    /**
     * Navigate to previous card
     */
    prev() {
        const prevIndex = (this.activeIndex - 1 + this.cards.length) % this.cards.length;
        this.goTo(prevIndex);
    }

    /**
     * Start autoplay timer
     */
    _startAutoplay() {
        if (!this.isAutoplayActive) return;

        this._stopAutoplay();
        this.autoplayTimeout = setTimeout(() => {
            if (this.isAutoplayActive && this.isVisible) {
                this.next();
            }
        }, this.config.autoplayDuration);
    }

    /**
     * Stop autoplay timer
     */
    _stopAutoplay() {
        if (this.autoplayTimeout) {
            clearTimeout(this.autoplayTimeout);
            this.autoplayTimeout = null;
        }
    }

    /**
     * Attach event listeners
     */
    _attachEvents() {
        // Navigation buttons
        document.getElementById('deckPrev')?.addEventListener('click', () => this.prev());
        document.getElementById('deckNext')?.addEventListener('click', () => this.next());

        // Progress bar clicks (jump to card)
        this.progressBars.forEach((bar, index) => {
            bar.addEventListener('click', () => this.goTo(index));
        });

        // Touch swipe
        this.deck.addEventListener('touchstart', (e) => this._onTouchStart(e), false);
        this.deck.addEventListener('touchmove', (e) => this._onTouchMove(e), false);
        this.deck.addEventListener('touchend', (e) => this._onTouchEnd(e), false);

        // Mouse drag (desktop)
        this.deck.addEventListener('mousedown', (e) => this._onTouchStart(e), false);
        this.deck.addEventListener('mousemove', (e) => this._onTouchMove(e), false);
        this.deck.addEventListener('mouseup', (e) => this._onTouchEnd(e), false);
        this.deck.addEventListener('mouseleave', () => {
            this.isSwiping = false;
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this._onKeydown(e));

        // Hover to pause/resume autoplay
        this.deck.addEventListener('mouseenter', () => {
            this._stopProgress();
            this._stopAutoplay();
        });

        this.deck.addEventListener('mouseleave', () => {
            if (this.isAutoplayActive && this.isVisible) {
                this._startProgress();
                this._startAutoplay();
            }
        });

        // Visibility change (tab switch)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this._pauseAll();
                this._stopProgress();
                this._stopAutoplay();
            } else {
                this._playActive();
                if (this.isAutoplayActive && this.isVisible) {
                    this._startProgress();
                    this._startAutoplay();
                }
            }
        });
    }

    /**
     * Touch/mouse down handler
     */
    _onTouchStart(e) {
        this.isSwiping = true;
        this.touchStartX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        this.touchStartTime = Date.now();

        // Stop autoplay during interaction
        this._stopProgress();
        this._stopAutoplay();
    }

    /**
     * Touch/mouse move handler
     */
    _onTouchMove(e) {
        // Prevent default only for touch (avoid text selection issues)
        if (e.type.includes('touch')) {
            e.preventDefault();
        }
    }

    /**
     * Touch/mouse up handler (swipe detection)
     */
    _onTouchEnd(e) {
        if (!this.isSwiping) return;
        this.isSwiping = false;

        const touchEndX = e.type.includes('touch') ? e.changedTouches[0].clientX : e.clientX;
        const dx = touchEndX - this.touchStartX;
        const dt = Date.now() - this.touchStartTime;
        const velocity = Math.abs(dx) / dt;

        // Swipe detection: if distance > threshold OR velocity > threshold
        if (Math.abs(dx) > this.config.swipeThreshold || velocity > this.config.velocityThreshold) {
            if (dx > 0) {
                // Swiped right → show previous
                this.prev();
            } else {
                // Swiped left → show next
                this.next();
            }
        } else {
            // No swipe - resume autoplay
            if (this.isAutoplayActive && this.isVisible) {
                this._startProgress();
                this._startAutoplay();
            }
        }
    }

    /**
     * Keyboard navigation handler
     */
    _onKeydown(e) {
        if (!this.isVisible) return;

        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            this.prev();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            this.next();
        }
    }

    /**
     * Setup IntersectionObserver to pause videos when hero is out of view
     */
    _setupIntersectionObserver() {
        const heroSection = document.querySelector('.hero');
        if (!heroSection) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Hero is in view
                    this.isVisible = true;
                    this._playActive();
                    if (this.isAutoplayActive) {
                        this._startProgress();
                        this._startAutoplay();
                    }
                } else {
                    // Hero is out of view
                    this.isVisible = false;
                    this._pauseAll();
                    this._stopProgress();
                    this._stopAutoplay();
                }
            });
        }, {
            threshold: 0.1
        });

        observer.observe(heroSection);
    }

    /**
     * Content entrance animation (fade-in)
     */
    _contentEntranceAnimation() {
        const content = document.querySelector('.hero__content');
        if (!content) return;

        // Add animation class after a brief delay
        setTimeout(() => {
            content.classList.add('is-visible');
        }, 100);
    }

    /**
     * Cleanup and destroy instance
     */
    destroy() {
        this._stopProgress();
        this._stopAutoplay();
        this._pauseAll();
        // Remove event listeners? (Optional - depends on use case)
    }
}

// Initialize HeroDeck on page load
document.addEventListener('DOMContentLoaded', () => {
    window.heroDeck = new HeroDeck({
        autoplayDuration: 4000,
        swipeThreshold: 50,
        velocityThreshold: 0.5
    });
});
