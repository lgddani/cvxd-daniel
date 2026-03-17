// ===== GSAP ANIMATIONS =====

// Registrar ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// ===== CREAR PARTÍCULAS =====
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        // Tamaño aleatorio
        const size = Math.random() * 6 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        // Posición inicial aleatoria
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100 + 100}%`;

        // Delay y duración aleatorios
        particle.style.animationDelay = `${Math.random() * 15}s`;
        particle.style.animationDuration = `${Math.random() * 10 + 10}s`;

        particlesContainer.appendChild(particle);
    }
}

// ===== ANIMACIÓN HERO =====
function animateHero() {
    const tl = gsap.timeline();

    tl.from('.photo-container', {
        scale: 0,
        opacity: 0,
        duration: 1,
        ease: 'elastic.out(1, 0.5)'
    })
    .from('h1', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.5')
    .from('#hero p', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out'
    }, '-=0.4')
    .from('#hero .fa-map-marker-alt, #hero .fa-map-marker-alt + span', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power3.out'
    }, '-=0.3')
    .from('.fa-chevron-down', {
        opacity: 0,
        duration: 0.5
    }, '-=0.2');
}

// ===== ANIMACIONES DE SCROLL =====
function setupScrollAnimations() {
    // Section titles
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.to(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out'
        });
    });

    // About card
    gsap.to('.about-card', {
        scrollTrigger: {
            trigger: '.about-card',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
    });

    // Stat items
    gsap.utils.toArray('.stat-item').forEach((item, index) => {
        gsap.to(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
                onEnter: () => {
                    // Animar barra de progreso
                    const bar = item.querySelector('.stat-bar');
                    const width = bar.getAttribute('data-width');
                    gsap.to(bar, {
                        width: `${width}%`,
                        duration: 1.5,
                        ease: 'power3.out',
                        delay: 0.3
                    });
                }
            },
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: 'power3.out'
        });
    });

    // Interest cards
    gsap.utils.toArray('.interest-card').forEach((card, index) => {
        gsap.to(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: index * 0.15,
            ease: 'power3.out'
        });
    });

    // Hobby tags
    gsap.utils.toArray('.hobby-tag').forEach((tag, index) => {
        gsap.from(tag, {
            scrollTrigger: {
                trigger: tag,
                start: 'top 90%',
                toggleActions: 'play none none reverse'
            },
            scale: 0,
            opacity: 0,
            duration: 0.4,
            delay: index * 0.05,
            ease: 'back.out(1.7)'
        });
    });

    // Series items
    gsap.utils.toArray('.series-item').forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                toggleActions: 'play none none reverse'
            },
            x: -30,
            opacity: 0,
            duration: 0.5,
            delay: index * 0.1,
            ease: 'power3.out'
        });
    });

    // Food items
    gsap.utils.toArray('.food-item').forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            scale: 0,
            rotation: -180,
            duration: 0.8,
            delay: index * 0.2,
            ease: 'back.out(1.7)'
        });
    });

    // Flag items
    gsap.utils.toArray('.flag-item').forEach((item, index) => {
        gsap.to(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 88%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            duration: 0.5,
            delay: index * 0.08,
            ease: 'power3.out'
        });
    });

    // FAQ items
    gsap.utils.toArray('.faq-item').forEach((item, index) => {
        gsap.to(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: 'power3.out'
        });
    });

    // Footer / Contact
    gsap.from('#contact h2, #contact p, #contact .cta-button, #contact > div > div', {
        scrollTrigger: {
            trigger: '#contact',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
    });
}

// ===== EFECTO PARALLAX SUAVE =====
function setupParallax() {
    gsap.to('#particles', {
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1
        },
        y: -200,
        ease: 'none'
    });
}

// ===== EFECTO HOVER EN FOTO =====
function setupPhotoEffect() {
    const photo = document.querySelector('.photo-container');

    if (photo) {
        photo.addEventListener('mousemove', (e) => {
            const rect = photo.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(photo.querySelector('img'), {
                rotationY: x / 20,
                rotationX: -y / 20,
                duration: 0.5,
                ease: 'power2.out'
            });
        });

        photo.addEventListener('mouseleave', () => {
            gsap.to(photo.querySelector('img'), {
                rotationY: 0,
                rotationX: 0,
                duration: 0.5,
                ease: 'power2.out'
            });
        });
    }
}

// ===== EFECTO TYPING EN TAGLINE =====
function setupTypingEffect() {
    const tagline = document.getElementById('tagline');
    if (tagline) {
        const text = tagline.getAttribute('data-text');
        tagline.textContent = '';
        tagline.style.opacity = '1';

        let index = 0;
        const typeInterval = setInterval(() => {
            if (index < text.length) {
                tagline.textContent += text.charAt(index);
                index++;
            } else {
                clearInterval(typeInterval);
            }
        }, 40);
    }
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            gsap.to(window, {
                scrollTo: target,
                duration: 1,
                ease: 'power3.inOut'
            });
        }
    });
});

// ===== CURSOR PERSONALIZADO (OPCIONAL) =====
function setupCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        width: 20px;
        height: 20px;
        border: 2px solid #3b82f6;
        border-radius: 50%;
        position: fixed;
        top: 0;
        left: 0;
        pointer-events: none;
        z-index: 99999;
        transition: transform 0.15s ease-out, border-color 0.3s ease;
        display: none;
    `;
    document.body.appendChild(cursor);

    // Solo mostrar en desktop
    if (window.innerWidth > 768) {
        cursor.style.display = 'block';
        document.body.style.cursor = 'none';

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = (e.clientX - 10) + 'px';
            cursor.style.top = (e.clientY - 10) + 'px';
        });

        // Efecto hover en elementos interactivos
        const interactiveElements = document.querySelectorAll('a, button, .hobby-tag, .series-item, .food-item');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                gsap.to(cursor, {
                    scale: 1.5,
                    borderColor: '#60a5fa',
                    duration: 0.3
                });
            });
            el.addEventListener('mouseleave', () => {
                gsap.to(cursor, {
                    scale: 1,
                    borderColor: '#3b82f6',
                    duration: 0.3
                });
            });
        });
    }
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    animateHero();
    setupScrollAnimations();
    setupParallax();
    setupPhotoEffect();
    setupCustomCursor();

    // Typing effect después de la animación inicial
    setTimeout(setupTypingEffect, 1500);
});

// ===== REFRESH SCROLLTRIGGER EN RESIZE =====
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});
