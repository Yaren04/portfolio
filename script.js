// script.js

document.addEventListener('DOMContentLoaded', () => {

    // --- Sticky Navigation ---
    const nav = document.querySelector('.nav');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // --- Dark/Light Mode Switcher ---
    const themeBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');

    // Check local storage or system preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeIcon.className = 'ph-bold ph-sun';
    } else if (currentTheme === 'light') {
        // Light mode is default
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.body.classList.add('dark-mode');
        themeIcon.className = 'ph-bold ph-sun';
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');

            if (isDark) {
                themeIcon.className = 'ph-bold ph-sun';
                localStorage.setItem('theme', 'dark');
            } else {
                themeIcon.className = 'ph-bold ph-moon';
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // --- Typing Effect ---
    const textToType = "Computer Engineering Student | AI Research | Backend & Full-Stack";
    const typingElement = document.querySelector('.typing-text');
    let i = 0;
    const typingSpeed = 50; // ms per character

    function typeWriter() {
        if (i < textToType.length) {
            typingElement.innerHTML += textToType.charAt(i);
            i++;
            setTimeout(typeWriter, typingSpeed);
        }
    }

    // Start typing after a short delay
    setTimeout(typeWriter, 500);

    // --- Project Modal Logic ---
    const projectCards = document.querySelectorAll('.project-wrap');
    const modalOverlay = document.getElementById('projectModal');
    const closeBtn = document.querySelector('.close-modal-btn');

    if (modalOverlay) {
        const modalImg = document.getElementById('modalImg');
        const modalCategory = document.getElementById('modalCategory');
        const modalTitle = document.getElementById('modalTitle');
        const modalDesc = document.getElementById('modalDesc');
        const modalTagsContainer = document.getElementById('modalTags');

        projectCards.forEach(card => {
            card.style.cursor = 'pointer';
            card.addEventListener('click', (e) => {
                // Ignore clicks on external icon-btn links inside the card
                if (e.target.closest('.icon-btn')) return;

                // Extract data
                const imgEl = card.querySelector('img');
                const categoryEl = card.querySelector('.category');
                const titleEl = card.querySelector('h3');
                const descEl = card.querySelector('p');
                const tagsRaw = card.getAttribute('data-tags');

                // Populate modal
                if (imgEl) {
                    modalImg.src = imgEl.src;
                    modalImg.alt = imgEl.alt;
                }

                if (categoryEl) {
                    modalCategory.className = 'modal-category ' + Array.from(categoryEl.classList).filter(c => c !== 'category').join(' ');
                    modalCategory.innerText = categoryEl.innerText;
                }

                if (titleEl) modalTitle.innerText = titleEl.innerText;
                if (descEl) modalDesc.innerText = descEl.innerText;

                // Populate tags
                modalTagsContainer.innerHTML = '';
                if (tagsRaw) {
                    const tags = tagsRaw.split(',');
                    tags.forEach(t => {
                        const span = document.createElement('span');
                        span.className = 'modal-tag';
                        span.innerText = t.trim();
                        modalTagsContainer.appendChild(span);
                    });
                }

                // Show modal
                modalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
            });
        });

        // Close functions
        const closeModal = () => {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
        };

        if (closeBtn) closeBtn.addEventListener('click', closeModal);

        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeModal();
        });

        // Escape key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
                closeModal();
            }
        });
    }

    // --- Intersection Observer for Scroll Reveal ---
    const revealElements = document.querySelectorAll('.reveal-hidden');

    const revealOptions = {
        threshold: 0.1, // Trigger when 10% visible
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before it hits bottom
    };

    const revealOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

});
