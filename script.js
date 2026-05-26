/**
 * IPS Laboratorio Clínico - Interactive Client-Side Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. HEADER SCROLL EFFECT
    // ==========================================
    const header = document.getElementById('header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    // Initial check on load
    handleScroll();

    // ==========================================
    // 2. MOBILE NAVIGATION MENU
    // ==========================================
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
        // Prevent body scroll when menu is open on mobile
        document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    };

    const closeMenu = () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
    };

    mobileToggle.addEventListener('click', toggleMenu);

    // Close menu when clicking on any navigation link
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // ==========================================
    // 3. SCROLLSPY (ACTIVE LINK HIGHLIGHTING)
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    
    const scrollSpy = () => {
        const currentScrollY = window.pageYOffset;
        
        sections.forEach(currentSection => {
            const sectionHeight = currentSection.offsetHeight;
            // Get offset relative to document top, offset by header height
            const sectionTop = currentSection.offsetTop - 120;
            const sectionId = currentSection.getAttribute('id');
            
            if (currentScrollY > sectionTop && currentScrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-list a[href*=${sectionId}]`)?.classList.add('active');
            } else {
                document.querySelector(`.nav-list a[href*=${sectionId}]`)?.classList.remove('active');
            }
        });
    };

    window.addEventListener('scroll', scrollSpy);

    // ==========================================
    // 4. INTERACTIVE CONTACT FORM SUBMISSION
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const formSuccessMessage = document.getElementById('formSuccessMessage');
    const resetFormBtn = document.getElementById('resetFormBtn');

    if (contactForm && formSuccessMessage) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Stop page reload
            
            // Simple validation check (HTML5 does most, but let's be safe)
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();

            if (name === '' || email === '' || phone === '' || message === '') {
                alert('Por favor, complete todos los campos requeridos (*).');
                return;
            }

            // Simulate form submission (e.g. sending to server)
            // Show a visual loading state on button
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;

            setTimeout(() => {
                // Hide form, show success card
                contactForm.style.display = 'none';
                formSuccessMessage.style.display = 'block';
                
                // Reset button text
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }, 1200); // 1.2 seconds simulation delay
        });

        // Reset button logic
        if (resetFormBtn) {
            resetFormBtn.addEventListener('click', () => {
                contactForm.reset();
                formSuccessMessage.style.display = 'none';
                contactForm.style.display = 'flex';
            });
        }
    }
});
