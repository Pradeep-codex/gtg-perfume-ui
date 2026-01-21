// ===========================
// Main JavaScript
// ===========================

document.addEventListener('DOMContentLoaded', function() {
    
    // ===========================
    // Hamburger Menu Toggle
    // ===========================
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('mainNav');
    
    if (hamburger && nav) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            nav.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = nav.contains(event.target);
            const isClickOnHamburger = hamburger.contains(event.target);
            
            if (!isClickInsideNav && !isClickOnHamburger && nav.classList.contains('active')) {
                hamburger.classList.remove('active');
                nav.classList.remove('active');
            }
        });
        
        // Close menu when clicking on nav links
        const navLinks = nav.querySelectorAll('.nav-link');
        navLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                nav.classList.remove('active');
            });
        });
    }
    
    // ===========================
    // Smooth Scroll for Anchor Links
    // ===========================
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // ===========================
    // Product Gallery - Image Navigation
    // ===========================
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumbnail');
    const dots = document.querySelectorAll('.dot');
    const arrowLeft = document.querySelector('.gallery-arrow-left');
    const arrowRight = document.querySelector('.gallery-arrow-right');
    
    let currentImageIndex = 0;
    const images = Array.from(thumbnails).map(thumb => thumb.getAttribute('data-image'));
    
    function updateGallery(index) {
        currentImageIndex = index;
        
        // Add changing animation
        if (mainImage) {
            mainImage.classList.add('changing');
            setTimeout(function() {
                mainImage.classList.remove('changing');
            }, 500);
        }
        
        // Update main image
        if (mainImage && images[index]) {
            mainImage.src = images[index];
        }
        
        // Update thumbnails
        thumbnails.forEach((thumb, i) => {
            thumb.classList.toggle('active', i === index);
        });
        
        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }
    
    // Thumbnail click
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', function() {
            updateGallery(index);
        });
    });
    
    // Dot click
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            updateGallery(index);
        });
    });
    
    // Arrow navigation
    if (arrowLeft) {
        arrowLeft.addEventListener('click', function() {
            const newIndex = currentImageIndex > 0 ? currentImageIndex - 1 : images.length - 1;
            updateGallery(newIndex);
        });
    }
    
    if (arrowRight) {
        arrowRight.addEventListener('click', function() {
            const newIndex = currentImageIndex < images.length - 1 ? currentImageIndex + 1 : 0;
            updateGallery(newIndex);
        });
    }
    
    // ===========================
    // Subscription Toggle & Expand/Collapse
    // ===========================
    const subscriptionOptions = document.querySelectorAll('.subscription-option');
    const subscriptionRadios = document.querySelectorAll('.subscription-option input[type="radio"][name="subscription"]');
    
    subscriptionRadios.forEach(function(radio) {
        radio.addEventListener('change', function() {
            // Collapse all subscription contents
            subscriptionOptions.forEach(function(option) {
                const content = option.querySelector('.subscription-content');
                content.classList.remove('active');
            });
            
            // Expand selected subscription
            const selectedOption = this.closest('.subscription-option');
            const selectedContent = selectedOption.querySelector('.subscription-content');
            selectedContent.classList.add('active');
            
            // Update Add to Cart button
            updateAddToCartLink();
        });
    });
    
    // Make subscription header clickable
    subscriptionOptions.forEach(function(option) {
        const header = option.querySelector('.subscription-header');
        header.addEventListener('click', function() {
            const radio = this.querySelector('input[type="radio"]');
            if (radio && !radio.checked) {
                radio.checked = true;
                radio.dispatchEvent(new Event('change'));
            }
        });
    });
    
    // ===========================
    // Fragrance Selection
    // ===========================
    const fragranceRadios = document.querySelectorAll('input[type="radio"][name^="fragrance"]');
    
    fragranceRadios.forEach(function(radio) {
        radio.addEventListener('change', function() {
            updateAddToCartLink();
        });
    });
    
    // ===========================
    // Dynamic Add to Cart Link
    // ===========================
    function updateAddToCartLink() {
        const addToCartBtn = document.getElementById('addToCartBtn');
        
        // Get selected subscription type
        const selectedSubscription = document.querySelector('input[type="radio"][name="subscription"]:checked');
        if (!selectedSubscription) return;
        
        const subscriptionType = selectedSubscription.value; // 'single' or 'double'
        
        let cartUrl = '';
        
        if (subscriptionType === 'single') {
            // Get single fragrance selection
            const selectedFragrance = document.querySelector('input[type="radio"][name="fragrance-single"]:checked');
            if (selectedFragrance) {
                const fragrance = selectedFragrance.value;
                cartUrl = `/cart?subscription=single&fragrance=${fragrance}`;
            }
        } else if (subscriptionType === 'double') {
            // Get double fragrance selections
            const selectedFragrance1 = document.querySelector('input[type="radio"][name="fragrance-double-1"]:checked');
            const selectedFragrance2 = document.querySelector('input[type="radio"][name="fragrance-double-2"]:checked');
            
            if (selectedFragrance1 && selectedFragrance2) {
                const fragrance1 = selectedFragrance1.value;
                const fragrance2 = selectedFragrance2.value;
                cartUrl = `/cart?subscription=double&fragrance1=${fragrance1}&fragrance2=${fragrance2}`;
            }
        }
        
        // Update button href and state
        if (cartUrl) {
            addToCartBtn.href = cartUrl;
            addToCartBtn.style.opacity = '1';
            addToCartBtn.style.pointerEvents = 'auto';
        } else {
            addToCartBtn.href = '#';
            addToCartBtn.style.opacity = '0.5';
            addToCartBtn.style.pointerEvents = 'none';
        }
    }
    
    // Initialize cart link on page load
    updateAddToCartLink();
    
    // ===========================
    // Accordion Functionality
    // ===========================
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    accordionItems.forEach(function(item) {
        const header = item.querySelector('.accordion-header');
        
        header.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all accordion items
            accordionItems.forEach(function(accordionItem) {
                accordionItem.classList.remove('active');
                const icon = accordionItem.querySelector('.accordion-icon');
                if (icon) icon.textContent = '+';
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                const icon = item.querySelector('.accordion-icon');
                if (icon) icon.textContent = '–';
            }
        });
    });
    
    // ===========================
    // Animated Counter for Stats
    // ===========================
    const statNumbers = document.querySelectorAll('.stats-section .stat-number');
    let isAnimating = false;
    
    function animateCounters() {
        if (isAnimating) return;
        isAnimating = true;
        
        statNumbers.forEach(function(statNumber) {
            const target = parseInt(statNumber.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            
            const counter = setInterval(function() {
                current += increment;
                if (current >= target) {
                    statNumber.textContent = target + '%';
                    clearInterval(counter);
                } else {
                    statNumber.textContent = Math.floor(current) + '%';
                }
            }, 16);
        });
        
        // Reset after animation completes
        setTimeout(function() {
            isAnimating = false;
        }, 2100);
    }
    
    function resetCounters() {
        statNumbers.forEach(function(statNumber) {
            statNumber.textContent = '0%';
        });
    }
    
    // Intersection Observer for scroll-triggered animation
    const statsSection = document.querySelector('.stats-section');
    
    if (statsSection) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    // Start animation when section comes into view
                    animateCounters();
                } else {
                    // Reset counters when section leaves view
                    resetCounters();
                }
            });
        }, {
            threshold: 0.3 // Trigger when 30% of section is visible
        });
        
        observer.observe(statsSection);
    }
    
    // ===========================
    // Comparison Table Scroll Indicator
    // ===========================
    const tableWrapper = document.querySelector('.table-wrapper');
    
    if (tableWrapper) {
        // Check if table is scrolled to end
        function checkScrollEnd() {
            const scrollLeft = tableWrapper.scrollLeft;
            const scrollWidth = tableWrapper.scrollWidth;
            const clientWidth = tableWrapper.clientWidth;
            
            if (scrollLeft + clientWidth >= scrollWidth - 10) {
                tableWrapper.classList.add('scrolled-end');
            } else {
                tableWrapper.classList.remove('scrolled-end');
            }
        }
        
        tableWrapper.addEventListener('scroll', checkScrollEnd);
        
        // Initial check
        checkScrollEnd();
    }
    
    // ===========================
    // Scroll-Triggered Animations
    // ===========================
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const animateOnScroll = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Target elements for scroll animations
    const fadeElements = document.querySelectorAll('.collection-title, .comparison-title, .footer');
    const statBlocks = document.querySelectorAll('.stat-block');
    
    fadeElements.forEach(function(el) {
        el.classList.add('fade-in-up');
        animateOnScroll.observe(el);
    });
    
    // Animate stat blocks with delay
    statBlocks.forEach(function(block, index) {
        animateOnScroll.observe(block);
        setTimeout(function() {
            block.classList.add('animated');
        }, index * 100);
    });
    
});
