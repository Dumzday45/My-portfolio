/**
 * Complete Portfolio Architecture Interactions Orchestrator
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- MOBILE HAMBURGER MENU ACTIONS ---
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', !isExpanded);
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    };

    hamburger.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });


    // --- NAVBAR GLASSMORPHISM SCROLL ROUTINE ---
    const navbar = document.getElementById('navbar');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        // Toggle Nav Bar state
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Toggle Back To Top Button visibility parameters
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    // --- INTERSECTION OBSERVER FOR TRANSITION ELEMENTS ---
    const revealElements = document.querySelectorAll('.reveal-fade-up, .reveal-fade-left, .reveal-fade-right');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target); // Optimize runtime execution
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    revealElements.forEach(el => revealObserver.observe(el));


    // --- SKILLS PROGRESS BAR ANIMATION STRATEGY ---
    const skillProgressWrappers = document.querySelectorAll('.skill-progress-wrapper');
    
    const skillsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const wrapper = entry.target;
                const targetPercent = parseInt(wrapper.getAttribute('data-percentage'), 10);
                const fillBar = wrapper.querySelector('.progress-bar-fill');
                const percentLabel = wrapper.querySelector('.skill-percentage');
                
                fillBar.style.width = `${targetPercent}%`;
                
                // Count-up execution logic
                let currentPercent = 0;
                const duration = 1200; // ms
                const steps = targetPercent;
                const stepTime = duration / steps;
                
                const timer = setInterval(() => {
                    currentPercent++;
                    percentLabel.textContent = `${currentPercent}%`;
                    if (currentPercent >= targetPercent) {
                        clearInterval(timer);
                    }
                }, stepTime);

                observer.unobserve(wrapper);
            }
        });
    }, { threshold: 0.5 });

    skillProgressWrappers.forEach(item => skillsObserver.observe(item));


    // --- PROJECT FILTRATION MATRIX PIPELINE ---
    const filterTabs = document.querySelectorAll('.filter-tab');
    const projectCards = document.querySelectorAll('.project-card');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filterValue = tab.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.classList.remove('hide');
                    // Force Layout Trigger to replay potential animations safely
                    card.style.animation = 'none';
                    card.offsetHeight; 
                    card.style.animation = null;
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });


    // --- TESTIMONIAL CAROUSEL ENGINE ---
    const track = document.getElementById('carousel-track');
    const cards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dotsContainer = document.getElementById('carousel-dots');
    
    let currentIndex = 0;
    let autoPlayTimer;

    // Build functional carousel indicator node elements dynamically
    if (cards.length > 0 && dotsContainer) {
        cards.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            if (index === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Go to testimonial slide ${index + 1}`);
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.carousel-dot');

        const updateCarouselPosition = () => {
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === currentIndex);
            });
        };

        const nextSlide = () => {
            currentIndex = (currentIndex + 1) % cards.length;
            updateCarouselPosition();
        };

        const prevSlide = () => {
            currentIndex = (currentIndex - 1 + cards.length) % cards.length;
            updateCarouselPosition();
        };

        const resetAutoplay = () => {
            clearInterval(autoPlayTimer);
            autoPlayTimer = setInterval(nextSlide, 4000);
        };

        nextBtn.addEventListener('click', () => { nextSlide(); resetAutoplay(); });
        prevBtn.addEventListener('click', () => { prevSlide(); resetAutoplay(); });

        dots.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                currentIndex = idx;
                updateCarouselPosition();
                resetAutoplay();
            });
        });

        autoPlayTimer = setInterval(nextSlide, 4000);
    }


    // --- VALIDATION, SANITIZATION, AND REAL WEB3FORMS SUBMISSION ---
    const form = document.getElementById('contact-form');
    const messageInput = document.getElementById('form-message');
    const charCounter = document.getElementById('char-counter');
    const successMsg = document.getElementById('form-success');
    const generalErrorMsg = document.getElementById('form-general-error');

    if (form && messageInput) {
        // Tracking textarea input dynamic count
        messageInput.addEventListener('input', () => {
            const len = messageInput.value.length;
            charCounter.textContent = `${len} / 1000`;
            if (len > 1000) {
                charCounter.style.color = '#e74c3c';
            } else {
                charCounter.style.color = '#94a3b8';
            }
        });

        const validateEmail = (email) => {
            const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            return re.test(String(email).toLowerCase());
        };

        const checkFieldValidity = (inputElement, condition) => {
            const group = inputElement.parentElement;
            if (condition) {
                group.classList.remove('invalid');
                return true;
            } else {
                group.classList.add('invalid');
                return false;
            }
        };

        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop the page from redirecting to the error screen
            
            // Fetch explicit target elements
            const name = document.getElementById('form-name');
            const email = document.getElementById('form-email');
            const subject = document.getElementById('form-subject');
            const message = document.getElementById('form-message');

            // Execute validations against rule definitions
            const isNameValid = checkFieldValidity(name, name.value.trim() !== '');
            const isEmailValid = checkFieldValidity(email, validateEmail(email.value.trim()));
            const isSubjectValid = checkFieldValidity(subject, subject.value.trim() !== '');
            const isMessageValid = checkFieldValidity(messageInput, messageInput.value.trim().length >= 10 && messageInput.value.trim().length <= 1000);

            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                const submitButton = document.getElementById('form-submit');
                submitButton.disabled = true;
                submitButton.textContent = "Transmitting Details...";

                // Gather all form fields automatically (includes your hidden access_key)
                const formData = new FormData(form);

                // Send data to Web3Forms in the background via AJAX/Fetch API
                fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        // Success UI State
                        successMsg.style.display = 'block';
                        generalErrorMsg.style.display = 'none';
                        form.reset();
                        charCounter.textContent = "0 / 1000";
                        
                        // Hide success notification block after 6 seconds
                        setTimeout(() => { successMsg.style.display = 'none'; }, 6000);
                    } else {
                        // Web3Forms API rejected it (e.g., invalid key)
                        generalErrorMsg.textContent = "✕ API Error: " + data.message;
                        generalErrorMsg.style.display = 'block';
                    }
                })
                .catch(error => {
                    // Network error occurred
                    generalErrorMsg.textContent = "✕ Network failure. Please try again later.";
                    generalErrorMsg.style.display = 'block';
                })
                .finally(() => {
                    // Reset button state
                    submitButton.disabled = false;
                    submitButton.textContent = "Send Message";
                });

            } else {
                generalErrorMsg.textContent = "✕ Submission failed. Please fix structural errors and submit again.";
                generalErrorMsg.style.display = 'block';
                successMsg.style.display = 'none';
            }
        });
    }


    // --- SYNC NAVBAR LINKS TO PRESENT ACTIVE VIEWPORT SECTIONS ---
    const sections = document.querySelectorAll('section[id]');
    
    const activeNavScrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
                });
            }
        });
    }, { threshold: 0.25, rootMargin: "-20% 0px -60% 0px" });

    sections.forEach(sec => activeNavScrollObserver.observe(sec));
});