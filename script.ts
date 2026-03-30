// Mobile Menu Toggle
const setupMobileMenu = () => {
    const menuToggle = document.querySelector('.menu-toggle') as HTMLButtonElement | null;
    const navMenu = document.getElementById('main-nav') as HTMLElement | null;
    const navItems = document.querySelectorAll('.nav-item');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', String(!isExpanded));
            navMenu.classList.toggle('open');
            
            // Toggle icon
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });

        // Close menu on link click
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navMenu.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }
};

// Form Validation
const setupFormValidation = () => {
    const form = document.getElementById('contactForm') as HTMLFormElement | null;
    if (!form) return;

    form.addEventListener('submit', (e: Event) => {
        e.preventDefault();
        
        let isValid = true;
        const nameInput = document.getElementById('name') as HTMLInputElement;
        const phoneInput = document.getElementById('phone') as HTMLInputElement;
        
        // Reset previous errors
        document.querySelectorAll('.form-group').forEach(group => group.classList.remove('has-error'));
        [nameInput, phoneInput].forEach(input => input.classList.remove('invalid'));

        // Basic Name validation
        if (!nameInput.value.trim()) {
            isValid = false;
            nameInput.classList.add('invalid');
            nameInput.closest('.form-group')?.classList.add('has-error');
        }

        // Phone Validation (simple length check for example)
        if (phoneInput.value.trim().length < 6) {
            isValid = false;
            phoneInput.classList.add('invalid');
            phoneInput.closest('.form-group')?.classList.add('has-error');
        }

        if (isValid) {
            const btn = form.querySelector('button[type="submit"]') as HTMLButtonElement;
            const originalText = btn.textContent;
            btn.textContent = 'Wird gesendet...';
            btn.disabled = true;

            const serviceSelect = document.getElementById('service') as HTMLSelectElement;

            const formData = {
                name: nameInput.value,
                phone: phoneInput.value,
                service: serviceSelect ? serviceSelect.value : '',
                _subject: 'Neue Kundenanfrage',
                _captcha: 'false'
            };

            fetch('https://formsubmit.co/ajax/Vs@Asm-entruempelung.de', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formData)
            })
            .then(response => response.json())
            .then(data => {
                const successMsg = document.getElementById('form-success-msg');
                if (successMsg) {
                    successMsg.classList.remove('hidden');
                    successMsg.textContent = 'Vielen Dank! Wir rufen Sie in Kürze zurück.';
                }
                form.reset();
                if (btn) {
                    btn.textContent = originalText;
                    btn.disabled = false;
                }
            })
            .catch(error => {
                const successMsg = document.getElementById('form-success-msg');
                if (successMsg) {
                    successMsg.classList.remove('hidden');
                    successMsg.textContent = 'Ein Fehler ist aufgetreten. Bitte rufen Sie uns an.';
                }
                if (btn) {
                    btn.textContent = originalText;
                    btn.disabled = false;
                }
                console.error(error);
            });
        }
    });
};

// Modal Logic
const setupModals = () => {
    const modalTriggers = document.querySelectorAll('.modal-trigger');
    const modals = document.querySelectorAll('.modal');
    const closeBtns = document.querySelectorAll('.modal-close');

    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e: Event) => {
            e.preventDefault();
            const targetId = (trigger as HTMLAnchorElement).getAttribute('href')?.substring(1);
            const targetModal = document.getElementById(targetId || '');
            if (targetModal) {
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
                targetModal.classList.remove('hidden');
                targetModal.setAttribute('aria-hidden', 'false');
            }
        });
    });

    const closeModal = (modal: Element) => {
        modal.classList.add('hidden');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            if (modal) closeModal(modal);
        });
    });

    // Close on backdrop click
    document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
        backdrop.addEventListener('click', (e) => {
            const modal = (e.target as Element).closest('.modal');
            if (modal) closeModal(modal);
        });
    });
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    setupMobileMenu();
    setupFormValidation();
    setupModals();
});
