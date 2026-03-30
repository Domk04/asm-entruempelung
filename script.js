"use strict";

// Mobile Menu Toggle
var setupMobileMenu = function () {
    var menuToggle = document.querySelector('.menu-toggle');
    var navMenu = document.getElementById('main-nav');
    var navItems = document.querySelectorAll('.nav-item');
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function () {
            var isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', String(!isExpanded));
            navMenu.classList.toggle('open');
            // Toggle icon
            var icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
        // Close menu on link click
        navItems.forEach(function (item) {
            item.addEventListener('click', function () {
                navMenu.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
                var icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }
};

// Form Validation
var setupFormValidation = function () {
    var form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var isValid = true;
        var nameInput = document.getElementById('name');
        var phoneInput = document.getElementById('phone');
        
        // Reset previous errors
        document.querySelectorAll('.form-group').forEach(function (group) { 
            group.classList.remove('has-error'); 
        });
        [nameInput, phoneInput].forEach(function (input) { 
            input.classList.remove('invalid'); 
        });
        
        // Basic Name validation
        if (!nameInput.value.trim()) {
            isValid = false;
            nameInput.classList.add('invalid');
            var group = nameInput.closest('.form-group');
            if (group) group.classList.add('has-error');
        }
        
        // Phone Validation (simple length check)
        if (phoneInput.value.trim().length < 6) {
            isValid = false;
            phoneInput.classList.add('invalid');
            var group = phoneInput.closest('.form-group');
            if (group) group.classList.add('has-error');
        }
        
        if (isValid) {
            var btn = form.querySelector('button[type="submit"]');
            var originalText = btn.textContent;
            btn.textContent = 'Wird gesendet...';
            btn.disabled = true;

            var serviceSelect = document.getElementById('service');
            var formData = {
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
            .then(function(response) { return response.json(); })
            .then(function(data) {
                var successMsg = document.getElementById('form-success-msg');
                if (successMsg) {
                    successMsg.classList.remove('hidden');
                    successMsg.textContent = 'Vielen Dank! Wir rufen Sie in Kürze zurück.';
                }
                form.reset();
                if (btn) {
                    btn.textContent = originalText || 'Unverbindlich anfragen';
                    btn.disabled = false;
                }
            })
            .catch(function(error) {
                var successMsg = document.getElementById('form-success-msg');
                if (successMsg) {
                    successMsg.classList.remove('hidden');
                    successMsg.textContent = 'Ein Fehler ist aufgetreten. Bitte rufen Sie uns an.';
                }
                if (btn) {
                    btn.textContent = originalText || 'Unverbindlich anfragen';
                    btn.disabled = false;
                }
                console.error(error);
            });
        }
    });
};

// Modal Logic
var setupModals = function () {
    var modalTriggers = document.querySelectorAll('.modal-trigger');
    var closeBtns = document.querySelectorAll('.modal-close');
    
    modalTriggers.forEach(function (trigger) {
        trigger.addEventListener('click', function (e) {
            e.preventDefault();
            var targetId = trigger.getAttribute('href');
            if (targetId) {
                targetId = targetId.substring(1);
            }
            var targetModal = document.getElementById(targetId || '');
            if (targetModal) {
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
                targetModal.classList.remove('hidden');
                targetModal.setAttribute('aria-hidden', 'false');
            }
        });
    });
    
    var closeModal = function (modal) {
        modal.classList.add('hidden');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };
    
    closeBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var modal = btn.closest('.modal');
            if (modal) closeModal(modal);
        });
    });
    
    // Close on backdrop click
    document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
        backdrop.addEventListener('click', function (e) {
            var modal = e.target.closest('.modal');
            if (modal) closeModal(modal);
        });
    });
};

// Before/After Slider Logic
var setupSlider = function () {
    var sliders = document.querySelectorAll('.comparison-slider');
    
    sliders.forEach(function (slider) {
        var handle = slider.querySelector('.slider-handle');
        var beforeOverlay = slider.querySelector('.before-image-overlay');
        
        if (!handle || !beforeOverlay) return;

        var isDragging = false;
        
        var updateSliderPosition = function (e) {
            if (!isDragging) return;
            
            var rect = slider.getBoundingClientRect();
            var x = 0;
            
            if (e.touches && e.touches.length > 0) {
                x = e.touches[0].clientX;
            } else {
                x = e.clientX;
            }
            
            var position = Math.max(0, Math.min(x - rect.left, rect.width));
            var percentage = (position / rect.width) * 100;
            
            handle.style.left = percentage + '%';
            beforeOverlay.style.clipPath = 'polygon(0 0, ' + percentage + '% 0, ' + percentage + '% 100%, 0 100%)';
        };
        
        // Mouse Events
        handle.addEventListener('mousedown', function () {
            isDragging = true;
            slider.classList.add('is-dragging');
        });
        window.addEventListener('mouseup', function () {
            isDragging = false;
            slider.classList.remove('is-dragging');
        });
        window.addEventListener('mousemove', updateSliderPosition);
        
        // Touch Events
        handle.addEventListener('touchstart', function () {
            isDragging = true;
            slider.classList.add('is-dragging');
        }, { passive: true });
        window.addEventListener('touchend', function () {
            isDragging = false;
            slider.classList.remove('is-dragging');
        });
        window.addEventListener('touchmove', updateSliderPosition, { passive: true });
    });
};

// Initialize app
document.addEventListener('DOMContentLoaded', function () {
    setupMobileMenu();
    setupFormValidation();
    setupModals();
    setupSlider();
});
