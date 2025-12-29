// ===========================
// Mobile Menu Toggle
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');

            // Animate hamburger menu
            const spans = this.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (navMenu.classList.contains('active')) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translateY(8px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translateY(-8px)';
                } else {
                    span.style.transform = '';
                    span.style.opacity = '';
                }
            });
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const spans = mobileMenuToggle.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = '';
                    span.style.opacity = '';
                });
            });
        });
    }
});

// ===========================
// Smooth Scrolling for Anchor Links
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');

        // Ignore empty anchors
        if (href === '#') {
            e.preventDefault();
            return;
        }

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===========================
// Video Background Optimization
// ===========================
const heroVideo = document.querySelector('.hero-video');

if (heroVideo) {
    // Pause video on mobile to save bandwidth
    function checkVideoPlayback() {
        if (window.innerWidth < 768) {
            heroVideo.pause();
            // Optionally show a static image instead
        } else {
            heroVideo.play().catch(error => {
                console.log('Video autoplay prevented:', error);
            });
        }
    }

    checkVideoPlayback();
    window.addEventListener('resize', checkVideoPlayback);
}

// ===========================
// Navbar Scroll Effect (Optional)
// ===========================
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add background to navbar on scroll
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(0, 0, 0, 0.9)';
        navbar.style.padding = '15px 0';
    } else {
        navbar.style.background = 'transparent';
        navbar.style.padding = '20px 0';
    }

    lastScroll = currentScroll;
});

// ===========================
// Logos Carousel
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.carousel-track');
    const prevBtn = document.querySelector('.carousel-btn-prev');
    const nextBtn = document.querySelector('.carousel-btn-next');
    const items = document.querySelectorAll('.carousel-item');

    if (!track || !prevBtn || !nextBtn || items.length === 0) return;

    let currentIndex = 0;
    let itemsToShow = 4;
    let autoplayInterval;

    // Función para obtener cuántos items mostrar según el ancho de pantalla
    function getItemsToShow() {
        const width = window.innerWidth;
        if (width < 480) return 1;
        if (width < 768) return 2;
        if (width < 1024) return 3;
        return 4;
    }

    // Función para actualizar el carrusel
    function updateCarousel() {
        itemsToShow = getItemsToShow();
        const maxIndex = Math.max(0, items.length - itemsToShow);

        // Asegurar que currentIndex esté dentro de los límites
        if (currentIndex > maxIndex) {
            currentIndex = maxIndex;
        }

        const gap = 40; // Debe coincidir con el gap en CSS
        const itemWidth = items[0].offsetWidth;
        const offset = -(currentIndex * (itemWidth + gap));

        track.style.transform = `translateX(${offset}px)`;

        // Actualizar estado de los botones
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex >= maxIndex;

        // Agregar opacidad a botones deshabilitados
        prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
        nextBtn.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
    }

    // Función para ir al siguiente item
    function nextSlide() {
        const maxIndex = Math.max(0, items.length - itemsToShow);
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateCarousel();
        } else {
            // Volver al inicio cuando llegue al final
            currentIndex = 0;
            updateCarousel();
        }
    }

    // Función para ir al item anterior
    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        } else {
            // Ir al final cuando esté al inicio
            const maxIndex = Math.max(0, items.length - itemsToShow);
            currentIndex = maxIndex;
            updateCarousel();
        }
    }

    // Event listeners para botones
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoplay();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoplay();
    });

    // Autoplay
    function startAutoplay() {
        autoplayInterval = setInterval(nextSlide, 4000); // Cambiar cada 4 segundos
    }

    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }

    function resetAutoplay() {
        stopAutoplay();
        startAutoplay();
    }

    // Pausar autoplay al hacer hover
    track.addEventListener('mouseenter', stopAutoplay);
    track.addEventListener('mouseleave', startAutoplay);

    // Actualizar carrusel cuando cambie el tamaño de la ventana
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            updateCarousel();
        }, 250);
    });

    // Soporte para touch/swipe en móviles
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoplay();
    });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        startAutoplay();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next
                nextSlide();
            } else {
                // Swipe right - prev
                prevSlide();
            }
        }
    }

    // Inicializar
    updateCarousel();
    startAutoplay();
});
