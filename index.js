/**
 * JavaScript Interactions for Apple English Academy
 * Premium UX and Animations
 */

document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileNav();
    initCurriculumTabs();
    initStatsCounter();
    initScrollReveal();
    initConsultationForm();
});

/**
 * 1. Change Header Style on Scroll
 */
function initHeaderScroll() {
    const header = document.getElementById('header');

    const checkScroll = () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Initial check
}

/**
 * 2. Mobile Navigation Drawer Menu Toggle
 */
function initMobileNav() {
    const toggleBtn = document.querySelector('.mobile-nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    const toggleMenu = () => {
        toggleBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('menu-open'); // Prevent background scrolling
    };

    toggleBtn.addEventListener('click', toggleMenu);

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });
}

/**
 * 3. Tab Switcher for target/curriculum processes
 */
function initCurriculumTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            // Remove active classes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Add active class to clicked button and target pane
            button.classList.add('active');
            const targetPane = document.getElementById(`tab-${targetTab}`);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });
}

/**
 * 4. Animate Stats Counter when in view
 */
function initStatsCounter() {
    const statNums = document.querySelectorAll('.stat-num');

    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        let current = 0;
        const duration = 1500; // ms
        const stepTime = Math.max(Math.floor(duration / target), 30);

        const timer = setInterval(() => {
            current += 1;
            el.textContent = current;
            if (current >= target) {
                el.textContent = target;
                clearInterval(timer);
            }
        }, stepTime);
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                obs.unobserve(entry.target); // Run only once
            }
        });
    }, { threshold: 0.5 });

    statNums.forEach(num => observer.observe(num));
}

/**
 * 5. Smooth Scroll Reveal Animations
 */
function initScrollReveal() {
    // Add reveal class to main structural blocks dynamically for clean HTML
    const revealTargets = [
        '.section-header',
        '.about-grid',
        '.system-steps .step-card',
        '.curriculum-grid .curriculum-card',
        '.director-layout',
        '.contact-grid',
        '.location-layout'
    ];

    revealTargets.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el, index) => {
            el.classList.add('reveal');
            // Stagger animation delays for grid items
            if (selector.includes('step-card') || selector.includes('curriculum-card')) {
                const delayIndex = index % 4;
                if (delayIndex > 0) {
                    el.classList.add(`delay-${delayIndex * 100}`);
                }
            }
        });
    });

    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Keep visible
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before item is in viewport
    });

    revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * 6. Consultation Form Submission & Modal Handling
 */
function initConsultationForm() {
    const form = document.getElementById('consultationForm');
    const successModal = document.getElementById('successModal');
    const closeModalBtn = document.getElementById('closeModal');

    if (!form) return;

    // Auto-format phone number with hyphens (e.g. 010-1234-5678)
    const phoneInput = document.getElementById('phoneNumber');
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            let val = e.target.value.replace(/[^0-9]/g, '');
            if (val.length > 3 && val.length <= 7) {
                val = val.slice(0, 3) + '-' + val.slice(3);
            } else if (val.length > 7) {
                val = val.slice(0, 3) + '-' + val.slice(3, 7) + '-' + val.slice(7, 11);
            }
            e.target.value = val;
        });
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Form Validation Check (HTML5 required fields already handled, but visual check)
        const parentName = document.getElementById('parentName').value.trim();
        const phoneNumber = document.getElementById('phoneNumber').value.trim();
        const studentGrade = document.getElementById('studentGrade').value;

        if (!parentName || !phoneNumber || !studentGrade) {
            alert('필수 입력 항목을 모두 작성해 주세요.');
            return;
        }

        // Show success modal
        successModal.classList.add('active');

        // Reset form
        form.reset();
    });

    // Modal closing options
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            successModal.classList.remove('active');
        });
    }

    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.classList.remove('active');
        }
    });
}
const kakaoBtn = document.getElementById("kakaoBtn");

if (kakaoBtn) {
    kakaoBtn.addEventListener("click", function (e) {
        e.preventDefault();

        alert(
            `카카오톡 상담은 현재 준비 중입니다.

☎ 전화문의
031-553-1236

곧 카카오톡 상담도 이용하실 수 있습니다.`
        );
    });
}