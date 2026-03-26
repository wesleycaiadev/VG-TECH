/**
 * VG Tech — Main Application Script (GSAP)
 */

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            const expanded = hamburger.getAttribute('aria-expanded') === 'true' || false;
            hamburger.setAttribute('aria-expanded', !expanded);
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Smooth Scroll offset for fixed navbar
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // GSAP Animations and Scroll Effects
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        const mm = gsap.matchMedia();

        // Only play animations if the user hasn't requested reduced motion
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            // Navbar scroll blur effect
            const nav = document.getElementById('navbar');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    nav.classList.add('scrolled');
                } else {
                    nav.classList.remove('scrolled');
                }
            });

            // Back to Top button
            const btt = document.querySelector('.btt');
            if (btt) {
                window.addEventListener('scroll', () => {
                    if (window.scrollY > 500) {
                        btt.classList.add('visible');
                    } else {
                        btt.classList.remove('visible');
                    }
                });
            }

            // Hero Timeline
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            tl.to('.hero-eyebrow', { opacity: 1, y: 0, duration: 1, delay: 0.2 })
                .to('.hero-h1 .line1', { opacity: 1, y: 0, duration: 1 }, "-=0.6")
                .to('.hero-h1 .line2', { opacity: 1, y: 0, duration: 1 }, "-=0.8")
                .to('.hero-sub', { opacity: 1, y: 0, duration: 1 }, "-=0.8")
                .to('.hero-cta', { opacity: 1, scale: 1, duration: 0.8 }, "-=0.6");

            // Scroll reveals for section titles and lines
            gsap.utils.toArray('.section-title').forEach(el => {
                gsap.from(el, {
                    scrollTrigger: { trigger: el, start: 'top 85%' },
                    y: 40, opacity: 0, duration: 1, ease: 'power3.out'
                });
            });

            // Fix for section line glitch: Animate scaleX instead of width/clipPath
            gsap.utils.toArray('.section-line').forEach(el => {
                gsap.set(el, { transformOrigin: 'left center' });
                gsap.from(el, {
                    scrollTrigger: { trigger: el, start: 'top 85%' },
                    scaleX: 0, duration: 1.2, ease: 'power3.inOut'
                });
            });

            gsap.utils.toArray('.sobre-body, .terminal').forEach(el => {
                gsap.from(el, {
                    scrollTrigger: { trigger: el, start: 'top 85%' },
                    y: 30, opacity: 0, duration: 1, stagger: 0.2, ease: 'power2.out'
                });
            });

            // 3D Tilt Parallax on About Card
            const card = document.querySelector('.about-card');
            if (card) {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;
                    gsap.to(card, {
                        rotationY: x * 0.05,
                        rotationX: -y * 0.05,
                        transformPerspective: 1000,
                        ease: 'power1.out',
                        duration: 0.5
                    });
                });
                card.addEventListener('mouseleave', () => {
                    gsap.to(card, { rotationY: 0, rotationX: 0, ease: 'power2.out', duration: 0.8 });
                });
            }

            // Services Stagger
            gsap.from('.serv-card', {
                scrollTrigger: { trigger: '.servicos-grid', start: 'top 85%' },
                y: 50, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'back.out(1.2)'
            });

            // Shop Stagger
            gsap.from('.prod-card', {
                scrollTrigger: { trigger: '.loja-grid', start: 'top 85%' },
                y: 60, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out'
            });

            // Pillars Stagger
            gsap.from('.pilar-card', {
                scrollTrigger: { trigger: '.pilares-grid', start: 'top 85%' },
                y: 40, opacity: 0, duration: 0.8, stagger: 0.2, ease: 'power2.out'
            });

            // Contact
            gsap.from('.map-wrap, .contato-card', {
                scrollTrigger: { trigger: '.contato-grid', start: 'top 85%' },
                y: 40, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out'
            });

        }); // end mm
    } else {
        // Fallback if GSAP is blocked or not loaded
        const nav = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                if (nav) nav.classList.add('scrolled');
            } else {
                if (nav) nav.classList.remove('scrolled');
            }
        });
    }
});
