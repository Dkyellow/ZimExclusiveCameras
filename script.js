document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.padding = '10px 50px';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.padding = '15px 50px';
        }
    });

    // Hero Carousel Redesign Logic
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-slide');
    const nextBtn = document.querySelector('.next-slide');
    let currentSlide = 0;

    function updateCarousel(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            let next = (currentSlide + 1) % slides.length;
            updateCarousel(next);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            let prev = (currentSlide - 1 + slides.length) % slides.length;
            updateCarousel(prev);
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            updateCarousel(index);
        });
    });

    // Auto-play carousel
    setInterval(() => {
        let next = (currentSlide + 1) % slides.length;
        updateCarousel(next);
    }, 5000);

    // Hire Widget Close logic
    const closeWidget = document.querySelector('.close-widget');
    const hireWidget = document.querySelector('.hire-widget');

    if (closeWidget) {
        closeWidget.addEventListener('click', () => {
            hireWidget.style.opacity = '0';
            hireWidget.style.transform = 'translateX(-50%) translateY(20px)';
            setTimeout(() => {
                hireWidget.style.display = 'none';
            }, 600);
        });
    }

    // Scroll reveal animation
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);

    // Apply reveal to sections
    const revealElements = document.querySelectorAll('.product-card, .cat-item, .deal-banner, .deal-text');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });

    // Handle revealed state
    document.querySelectorAll('.product-card, .cat-item, .deal-banner, .deal-text').forEach(el => {
        const style = document.createElement('style');
        style.innerHTML = `
            .revealed {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        `;
        document.head.appendChild(style);
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });

    // Simple micro-animation for Add to Cart
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function () {
            const originalText = this.innerText;
            this.innerText = 'Added!';
            this.style.background = '#000';
            setTimeout(() => {
                this.innerText = originalText;
                this.style.background = '#222';
            }, 2000);
        });
    });
});
