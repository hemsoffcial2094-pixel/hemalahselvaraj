/**
 * ==========================================================================
 * HEMALAH SELVARAJ - PORTFOLIO INTERACTION ENGINE
 * Vanilla JS logic for optimized 3D canvas particles, scroll reveals, active states,
 * interactive 3D Card tilt, cursor glows, and dynamic form interfaces.
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. ANTI-GRAVITY CURSOR GLOW LIGHT
       ========================================================================== */
    const cursorGlow = document.getElementById('cursor-glow');
    if (cursorGlow) {
        let mouseX = 0;
        let mouseY = 0;
        let glowX = 0;
        let glowY = 0;
        
        // Track target mouse position
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Smooth trailing interpolation (lerp)
        const updateGlowPosition = () => {
            const lerpFactor = 0.1; // lower = smoother lag-behind feel
            glowX += (mouseX - glowX) * lerpFactor;
            glowY += (mouseY - glowY) * lerpFactor;
            
            cursorGlow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
            requestAnimationFrame(updateGlowPosition);
        };
        updateGlowPosition();
    }

    /* ==========================================================================
       2. ZERO-GRAVITY ASCENDING PARTICLE NETWORK (HERO BACKDROP)
       ========================================================================== */
    const canvas = document.getElementById('hero-particles');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let clickSparks = [];
        let animationFrameId;

        // Visual ratios
        const particleCount = window.innerWidth < 768 ? 20 : 50;
        const connectionDistance = 140;
        
        const resizeCanvas = () => {
            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = canvas.parentElement.offsetHeight;
        };
        
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        // Standard Ascending Particle (Anti-Gravity drift)
        class AntiGravityParticle {
            constructor() {
                this.reset();
                this.y = Math.random() * canvas.height; // Spread initially
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = canvas.height + 20; // Start off-screen bottom
                this.radius = Math.random() * 2.5 + 1;
                // Defy gravity: always move upwards at different speeds
                this.vy = -(Math.random() * 0.4 + 0.15); 
                this.vx = (Math.random() - 0.5) * 0.2; // Minor drift
                this.alpha = Math.random() * 0.4 + 0.15;
            }

            update() {
                this.y += this.vy;
                this.x += this.vx;

                // Reset when floating off top
                if (this.y < -20) {
                    this.reset();
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 46, 46, ${this.alpha})`;
                ctx.shadowBlur = 8;
                ctx.shadowColor = 'rgba(255, 46, 46, 0.4)';
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        // Sparks created on canvas click
        class CyberSpark {
            constructor(x, y) {
                this.x = x;
                this.y = y;
                this.radius = Math.random() * 2 + 0.5;
                // Explode outwards
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 2 + 1;
                this.vx = Math.cos(angle) * speed;
                this.vy = Math.sin(angle) * speed - 0.5; // Drift upward slightly
                this.alpha = 1.0;
                this.decay = Math.random() * 0.02 + 0.015;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.alpha -= this.decay;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 46, 46, ${this.alpha})`;
                ctx.shadowBlur = 10;
                ctx.shadowColor = 'rgba(255, 46, 46, 0.8)';
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        // Initialize particles
        const initParticles = () => {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new AntiGravityParticle());
            }
        };
        initParticles();

        // Click interaction triggers burst of sparks
        canvas.parentElement.addEventListener('click', (e) => {
            const rect = canvas.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const clickY = e.clientY - rect.top;
            
            // Spawn cyber sparks
            for (let i = 0; i < 15; i++) {
                clickSparks.push(new CyberSpark(clickX, clickY));
            }
        });

        // Loop engine
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // 1. Draw ascending particles
            particles.forEach(p => {
                p.update();
                p.draw();
            });

            // 2. Draw dynamic connection webs
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < connectionDistance) {
                        const alpha = (1 - (dist / connectionDistance)) * 0.07;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(255, 46, 46, ${alpha})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }

            // 3. Process sparks burst
            for (let i = clickSparks.length - 1; i >= 0; i--) {
                const spark = clickSparks[i];
                spark.update();
                spark.draw();
                
                if (spark.alpha <= 0) {
                    clickSparks.splice(i, 1);
                }
            }

            animationFrameId = requestAnimationFrame(animate);
        };
        animate();
    }

    /* ==========================================================================
       3. INTERACTIVE 3D CARD TILT EFFECT (PREMIUM ANTI-GRAVITY INCLINES)
       ========================================================================== */
    const interactiveCards = document.querySelectorAll('.skill-card, .project-card');

    if (window.innerWidth > 900) { // Enable 3D tilt effects on desktop only
        interactiveCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left; // x offset inside element
                const y = e.clientY - rect.top;  // y offset inside element
                
                const width = rect.width;
                const height = rect.height;
                
                // Convert offsets to percentage ranges (-0.5 to 0.5)
                const percentX = (x / width) - 0.5;
                const percentY = (y / height) - 0.5;
                
                // Target rotation limits (max 10 degrees)
                const maxRotation = 10;
                const rotateY = percentX * maxRotation;
                const rotateX = -percentY * maxRotation; // negative inverted for correct angle incline
                
                // Apply 3D perspective tilts + standard hovering lifts
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px) scale(1.03)`;
                card.style.borderColor = 'rgba(255, 46, 46, 0.4)';
                card.style.boxShadow = `0 25px 50px -15px rgba(0,0,0,0.85), 0 0 30px rgba(255, 46, 46, 0.22)`;
            });

            // Smoothly ease card tilt on mouse leave
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
                card.style.borderColor = '';
                card.style.boxShadow = '';
            });
        });
    }

    /* ==========================================================================
       4. SCROLL REVEAL OBSERVER (FADE IN ON VIEWPORT ENTER)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animate once
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* ==========================================================================
       5. NAVBAR SCROLL STATE & ACTIVE LINK TRACKER
       ========================================================================== */
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const handleScroll = () => {
        // Toggle navbar scrolled state height/backdrop
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }

        // Active link tracking
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once initially

    /* ==========================================================================
       6. MOBILE DRAWER TOGGLE (HAMBURGER TOGGLER)
       ========================================================================== */
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navMenuLinks = document.querySelectorAll('.nav-menu a');

    const toggleMenu = () => {
        mobileToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
        document.body.classList.toggle('overflow-hidden'); // Disable body scroll
    };

    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleMenu);
    }

    navMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    /* ==========================================================================
       7. FUTURISTIC CONTACT FORM TRANSMISSION PIPELINE
       ========================================================================== */
    const contactForm = document.getElementById('portfolio-contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Extract values
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const subjectInput = document.getElementById('subject');
            const messageInput = document.getElementById('message');
            const submitBtn = contactForm.querySelector('.btn-submit');
            const submitBtnSpan = submitBtn.querySelector('span');

            // Save old state
            const origButtonHTML = submitBtn.innerHTML;

            // Form state UI animation
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            submitBtnSpan.textContent = 'Transmitting...';
            
            formStatus.className = 'form-status';
            formStatus.textContent = '> INITIALIZING_SECURE_CHANNEL...';

            setTimeout(() => {
                formStatus.textContent = '> PACKETS_ROUTED_THROUGH_ENCRYPT_GRID...';
            }, 600);

            // Simulate server handling/latency
            setTimeout(() => {
                // Success output
                formStatus.className = 'form-status success';
                formStatus.innerHTML = `[SUCCESS] Connection secure. Message decrypted.<br>Thank you, ${nameInput.value}! Hemalah will receive your packets shortly.`;
                
                // Reset Button
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.innerHTML = origButtonHTML;

                // Wipe form inputs beautifully
                contactForm.reset();
                
                // Clear success notification after 7 seconds
                setTimeout(() => {
                    formStatus.style.opacity = '0';
                    setTimeout(() => {
                        formStatus.innerHTML = '';
                        formStatus.style.opacity = '1';
                        formStatus.className = 'form-status';
                    }, 500);
                }, 7000);

            }, 2000);
        });
    }
});
