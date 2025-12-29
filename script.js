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
// Contact Form Validation & Submission
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        // Form field elements
        const nombreInput = document.getElementById('nombre');
        const emailInput = document.getElementById('email');
        const empresaInput = document.getElementById('empresa');
        const mensajeInput = document.getElementById('mensaje');

        // Error message elements
        const nombreError = document.getElementById('nombreError');
        const emailError = document.getElementById('emailError');
        const empresaError = document.getElementById('empresaError');
        const mensajeError = document.getElementById('mensajeError');

        // Form message element
        const formMessage = document.getElementById('formMessage');

        // Validation functions
        function validateNombre() {
            const value = nombreInput.value.trim();

            if (value === '') {
                showError(nombreInput, nombreError, 'El nombre y apellido es obligatorio');
                return false;
            }

            if (value.length < 3) {
                showError(nombreInput, nombreError, 'El nombre debe tener al menos 3 caracteres');
                return false;
            }

            clearError(nombreInput, nombreError);
            return true;
        }

        function validateEmail() {
            const value = emailInput.value.trim();

            if (value === '') {
                showError(emailInput, emailError, 'El correo electrónico es obligatorio');
                return false;
            }

            // Regular expression for email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(value)) {
                showError(emailInput, emailError, 'Por favor ingresa un correo electrónico válido');
                return false;
            }

            clearError(emailInput, emailError);
            return true;
        }

        function validateEmpresa() {
            const value = empresaInput.value.trim();

            if (value === '') {
                showError(empresaInput, empresaError, 'El nombre de la empresa es obligatorio');
                return false;
            }

            if (value.length < 2) {
                showError(empresaInput, empresaError, 'El nombre de la empresa debe tener al menos 2 caracteres');
                return false;
            }

            clearError(empresaInput, empresaError);
            return true;
        }

        function validateMensaje() {
            const value = mensajeInput.value.trim();

            if (value === '') {
                showError(mensajeInput, mensajeError, 'El mensaje es obligatorio');
                return false;
            }

            if (value.length < 10) {
                showError(mensajeInput, mensajeError, 'El mensaje debe tener al menos 10 caracteres');
                return false;
            }

            clearError(mensajeInput, mensajeError);
            return true;
        }

        function showError(input, errorElement, message) {
            input.classList.add('error');
            errorElement.textContent = message;
        }

        function clearError(input, errorElement) {
            input.classList.remove('error');
            errorElement.textContent = '';
        }

        function clearAllErrors() {
            clearError(nombreInput, nombreError);
            clearError(emailInput, emailError);
            clearError(empresaInput, empresaError);
            clearError(mensajeInput, mensajeError);
        }

        // Real-time validation on blur
        nombreInput.addEventListener('blur', validateNombre);
        emailInput.addEventListener('blur', validateEmail);
        empresaInput.addEventListener('blur', validateEmpresa);
        mensajeInput.addEventListener('blur', validateMensaje);

        // Clear error on input
        nombreInput.addEventListener('input', function() {
            if (nombreInput.classList.contains('error')) {
                validateNombre();
            }
        });

        emailInput.addEventListener('input', function() {
            if (emailInput.classList.contains('error')) {
                validateEmail();
            }
        });

        empresaInput.addEventListener('input', function() {
            if (empresaInput.classList.contains('error')) {
                validateEmpresa();
            }
        });

        mensajeInput.addEventListener('input', function() {
            if (mensajeInput.classList.contains('error')) {
                validateMensaje();
            }
        });

        // Form submission
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            // Clear previous messages
            formMessage.className = 'form-message';
            formMessage.textContent = '';

            // Validate all fields
            const isNombreValid = validateNombre();
            const isEmailValid = validateEmail();
            const isEmpresaValid = validateEmpresa();
            const isMensajeValid = validateMensaje();

            // If any validation fails, stop submission
            if (!isNombreValid || !isEmailValid || !isEmpresaValid || !isMensajeValid) {
                formMessage.className = 'form-message error';
                formMessage.textContent = 'Por favor corrige los errores en el formulario';
                return;
            }

            // Get form data
            const formData = {
                nombre: nombreInput.value.trim(),
                email: emailInput.value.trim(),
                empresa: empresaInput.value.trim(),
                mensaje: mensajeInput.value.trim()
            };

            // Show loading state
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const btnText = submitButton.querySelector('.btn-text');
            const btnLoading = submitButton.querySelector('.btn-loading');

            submitButton.disabled = true;
            btnText.style.display = 'none';
            btnLoading.style.display = 'inline';

            try {
                // Send form data via email service
                // OPCIÓN 1: Usando Formspree (requiere crear cuenta y obtener endpoint)
                // Reemplaza 'YOUR_FORMSPREE_ID' con tu ID de Formspree
                // const response = await fetch('https://formspree.io/f/YOUR_FORMSPREE_ID', {
                //     method: 'POST',
                //     headers: {
                //         'Content-Type': 'application/json'
                //     },
                //     body: JSON.stringify(formData)
                // });

                // OPCIÓN 2: Usando EmailJS (requiere configuración de EmailJS)
                // Descomentar y configurar con tus credenciales de EmailJS
                // emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)

                // OPCIÓN 3: Envío a tu propio backend
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    // Success
                    formMessage.className = 'form-message success';
                    formMessage.textContent = '¡Mensaje enviado exitosamente! Te contactaré pronto.';

                    // Reset form
                    contactForm.reset();
                    clearAllErrors();
                } else {
                    // Error response from server
                    throw new Error('Error al enviar el mensaje');
                }
            } catch (error) {
                // Network or other error
                console.error('Error:', error);
                formMessage.className = 'form-message error';
                formMessage.textContent = 'Hubo un error al enviar el mensaje. Por favor intenta nuevamente o contáctame directamente.';
            } finally {
                // Reset button state
                submitButton.disabled = false;
                btnText.style.display = 'inline';
                btnLoading.style.display = 'none';
            }
        });
    }
});
