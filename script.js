document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       MOBILE NAVIGATION TOGGLE
       ========================================================================== */
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            mobileToggle.classList.toggle('active');
            
            // Hamburger to X animation
            const bars = mobileToggle.querySelectorAll('.bar');
            if (mobileToggle.classList.contains('active')) {
                bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                mobileToggle.classList.remove('active');
                const bars = mobileToggle.querySelectorAll('.bar');
                bars.forEach(bar => bar.style.transform = 'none');
                bars[1].style.opacity = '1';
            });
        });
    }

    /* ==========================================================================
       TYPING EFFECT (HERO)
       ========================================================================== */
    const typingText = document.getElementById('typing-text');
    const phrases = [
        "Especialista em Eficiência Comercial",
        "CRM Governance & HubSpot Architect",
        "Automação de Processos via n8n",
        "Inteligência Artificial Aplicada a Vendas",
        "Líder de Revenue Operations (RevOps)"
    ];
    
    let phraseIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typingText.textContent = currentPhrase.substring(0, characterIndex - 1);
            characterIndex--;
            typingSpeed = 50; // Faster erasing
        } else {
            typingText.textContent = currentPhrase.substring(0, characterIndex + 1);
            characterIndex++;
            typingSpeed = 100; // Normal typing
        }

        if (!isDeleting && characterIndex === currentPhrase.length) {
            typingSpeed = 2000; // Pause at the end of word
            isDeleting = true;
        } else if (isDeleting && characterIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typingSpeed);
    }

    if (typingText) {
        type();
    }

    /* ==========================================================================
       SCROLL-TRIGGERED STATS COUNTER
       ========================================================================== */
    const stats = document.querySelectorAll('.stat-number');
    
    function animateCounters() {
        stats.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const prefix = stat.getAttribute('data-prefix') || '';
            const suffix = stat.getAttribute('data-suffix') || '';
            const duration = 2000; // 2 seconds
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out quad
                const easeProgress = progress * (2 - progress);
                
                const currentValue = Math.floor(easeProgress * target);
                stat.textContent = `${prefix}${currentValue}${suffix}`;

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = `${prefix}${target}${suffix}`;
                }
            }

            requestAnimationFrame(updateCounter);
        });
    }

    // Intersection Observer for Stats
    const statsContainer = document.querySelector('.stats-grid');
    if (statsContainer) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        observer.observe(statsContainer);
    }

    /* ==========================================================================
       CASE STUDY SELECTOR (TABS)
       ========================================================================== */
    const tabButtons = document.querySelectorAll('.case-tab-btn');
    const caseContents = document.querySelectorAll('.case-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetCase = button.getAttribute('data-case');

            // Remove active classes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            caseContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button and current content
            button.classList.add('active');
            const targetContent = document.getElementById(targetCase);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       PLAYBOOKS ACCORDION (PROCESSES)
       ========================================================================== */
    const processCards = document.querySelectorAll('.process-main-card');

    processCards.forEach(card => {
        card.addEventListener('click', () => {
            const isCurrentlyActive = card.classList.contains('active');
            const toggleText = card.querySelector('.process-detail-toggle');
            
            // Close all other process cards
            processCards.forEach(c => {
                c.classList.remove('active');
                const otherToggle = c.querySelector('.process-detail-toggle');
                if (otherToggle) {
                    otherToggle.innerHTML = 'Ver Impacto Operacional &rarr;';
                }
            });

            if (!isCurrentlyActive) {
                card.classList.add('active');
                if (toggleText) {
                    toggleText.innerHTML = 'Fechar Detalhes &larr;';
                }
            } else {
                card.classList.remove('active');
                if (toggleText) {
                    toggleText.innerHTML = 'Ver Impacto Operacional &rarr;';
                }
            }
        });
    });

    /* ==========================================================================
       CLIPBOARD COPY UTILITY
       ========================================================================== */
    function setupCopyToClipboard(buttonId, toastId) {
        const button = document.getElementById(buttonId);
        const toast = document.getElementById(toastId);

        if (button && toast) {
            button.addEventListener('click', () => {
                const textToCopy = button.getAttribute('data-clipboard');
                
                navigator.clipboard.writeText(textToCopy).then(() => {
                    toast.classList.add('show');
                    setTimeout(() => {
                        toast.classList.remove('show');
                    }, 2000);
                }).catch(err => {
                    console.error('Falha ao copiar texto: ', err);
                });
            });
        }
    }

    setupCopyToClipboard('copyEmail', 'toastEmail');
    setupCopyToClipboard('copyPhone', 'toastPhone');

    /* ==========================================================================
       SCROLL FADE-IN ANIMATION
       ========================================================================== */
    // Add fade-in classes to sections and key blocks
    const animatedElements = [];
    document.querySelectorAll('.section, .stat-card, .stack-card, .contact-card').forEach(el => {
        el.classList.add('fade-in-section');
        animatedElements.push(el);
    });

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    animatedElements.forEach(el => {
        scrollObserver.observe(el);
    });

    /* ==========================================================================
       NAVBAR LINK ACTIVE HIGHLIGHT ON SCROLL
       ========================================================================== */
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavLink() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add('active');
            } else {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove('active');
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);
});
