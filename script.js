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
       HERO WIDGET TAB SYSTEM & KANBAN SIMULATION
       ========================================================================== */
    const widgetTabBtns = document.querySelectorAll('.widget-tab-btn');
    const widgetViews = document.querySelectorAll('.widget-view');

    widgetTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-widget-tab');
            
            widgetTabBtns.forEach(b => b.classList.remove('active'));
            widgetViews.forEach(v => v.classList.remove('active'));

            btn.classList.add('active');
            const targetView = document.getElementById(`widget-${targetTab}`);
            if (targetView) {
                targetView.classList.add('active');
            }
        });
    });

    // Kanban Simulation Loop
    const leadNames = [
        { name: "Dr. Henrique Silva", value: "R$ 12.500" },
        { name: "Clínica OdontoPlus", value: "R$ 18.000" },
        { name: "Dra. Patrícia Lima", value: "R$ 8.900" },
        { name: "CardioCenter SP", value: "R$ 22.000" },
        { name: "Dr. Roberto Santos", value: "R$ 14.200" },
        { name: "MedGrupo Paulista", value: "R$ 31.000" }
    ];

    let leadIndex = 0;
    const crmLeadArea = document.getElementById('crm-lead-area');
    const crmEnrichedArea = document.getElementById('crm-enriched-area');
    const crmWonArea = document.getElementById('crm-won-area');

    function createLeadCard() {
        if (!crmLeadArea || !crmEnrichedArea || !crmWonArea) return;

        const leadData = leadNames[leadIndex];
        leadIndex = (leadIndex + 1) % leadNames.length;

        // 1. Create lead card
        const cardId = `lead-card-${Date.now()}`;
        const card = document.createElement('div');
        card.className = 'crm-sim-card';
        card.id = cardId;
        card.innerHTML = `
            <span>${leadData.name}</span>
            <span class="crm-card-val">${leadData.value}</span>
        `;
        
        crmLeadArea.appendChild(card);

        // Limit column elements to prevent overflows
        if (crmLeadArea.children.length > 3) {
            crmLeadArea.removeChild(crmLeadArea.firstElementChild);
        }

        // 2. Transition to Enriched (Triagem)
        setTimeout(() => {
            const currentCard = document.getElementById(cardId);
            if (currentCard && currentCard.parentNode === crmLeadArea) {
                crmLeadArea.removeChild(currentCard);
                currentCard.classList.add('enriched');
                currentCard.innerHTML = `
                    <span>⚡ ${leadData.name}</span>
                    <span class="crm-card-val" style="color: var(--accent-ai)">Lead Score: 92/100</span>
                `;
                crmEnrichedArea.appendChild(currentCard);

                if (crmEnrichedArea.children.length > 3) {
                    crmEnrichedArea.removeChild(crmEnrichedArea.firstElementChild);
                }

                // 3. Transition to Won (Fechado)
                setTimeout(() => {
                    const wonCard = document.getElementById(cardId);
                    if (wonCard && wonCard.parentNode === crmEnrichedArea) {
                        crmEnrichedArea.removeChild(wonCard);
                        wonCard.classList.remove('enriched');
                        wonCard.classList.add('won');
                        wonCard.innerHTML = `
                            <span>🏆 ${leadData.name}</span>
                            <span class="crm-card-val" style="color: var(--success)">Fechado! ${leadData.value}</span>
                        `;
                        crmWonArea.appendChild(wonCard);

                        if (crmWonArea.children.length > 3) {
                            crmWonArea.removeChild(crmWonArea.firstElementChild);
                        }
                    }
                }, 2500);
            }
        }, 2000);
    }

    // Start simulation loop
    if (crmLeadArea) {
        // Initial cards
        setTimeout(createLeadCard, 500);
        setInterval(createLeadCard, 3500);
    }

    /* ==========================================================================
       INTERACTIVE N8N FLOW TOOLTIPS (CASE 1)
       ========================================================================== */
    const flowNodes = document.querySelectorAll('.flow-node');
    const flowTooltip = document.getElementById('flowTooltip');

    const nodeInfo = {
        lead: {
            title: "Gatilho: Formulário Meta / Google Ads",
            desc: "O paciente/cliente clica no anúncio e preenche os dados (WhatsApp, Nome, Especialidade). O webhook é disparado instantaneamente pelo formulário."
        },
        n8n: {
            title: "n8n Automation Engine",
            desc: "O coração da automação. Recebe o webhook, faz a higienização dos dados do lead, valida o número de WhatsApp e verifica se o contato já existe no banco."
        },
        ai: {
            title: "AI Lead Enrichment (Triagem por IA)",
            desc: "A inteligência artificial analisa as informações corporativas ou respostas abertas do lead para classificar sua intenção de compra e definir o Lead Score."
        },
        hubspot: {
            title: "HubSpot CRM",
            desc: "Cria o contato, associa a uma empresa, abre um negócio no pipeline comercial correto e atribui o proprietário da conta com base na escala de plantão."
        },
        sales: {
            title: "Alerta Instantâneo no WhatsApp/Slack",
            desc: "O n8n envia um aviso formatado para o vendedor com todos os dados enriquecidos e link do CRM. O SLA de primeiro contato cai para menos de 5 minutos."
        }
    };

    flowNodes.forEach(node => {
        node.addEventListener('click', () => {
            // Remove active status from all nodes
            flowNodes.forEach(n => n.classList.remove('active'));
            
            // Add active class to clicked node
            node.classList.add('active');

            const nodeType = node.getAttribute('data-node');
            const info = nodeInfo[nodeType];

            if (info && flowTooltip) {
                flowTooltip.style.opacity = '0';
                setTimeout(() => {
                    flowTooltip.innerHTML = `
                        <div class="tooltip-title" style="color: ${nodeType === 'lead' || nodeType === 'n8n' ? 'var(--accent-n8n)' : nodeType === 'ai' ? 'var(--accent-ai)' : nodeType === 'hubspot' ? 'var(--accent-hubspot)' : 'var(--success)'}">${info.title}</div>
                        <div class="tooltip-desc">${info.desc}</div>
                    `;
                    flowTooltip.style.opacity = '1';
                }, 15000); // Small transition
                flowTooltip.innerHTML = `
                    <div class="tooltip-title" style="color: ${nodeType === 'lead' || nodeType === 'n8n' ? 'var(--accent-n8n)' : nodeType === 'ai' ? 'var(--accent-ai)' : nodeType === 'hubspot' ? 'var(--accent-hubspot)' : 'var(--success)'}">${info.title}</div>
                    <div class="tooltip-desc">${info.desc}</div>
                `;
            }
        });
    });

    /* ==========================================================================
       SCROLL FADE-IN & CHARTS ANIMATION TRIGGER
       ========================================================================== */
    const animatedElements = [];
    document.querySelectorAll('.section, .stat-card, .stack-card, .contact-card, .chart-card').forEach(el => {
        el.classList.add('fade-in-section');
        animatedElements.push(el);
    });

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // If the intersecting element is a chart card, trigger chart animations
                if (entry.target.classList.contains('chart-card')) {
                    entry.target.classList.add('animated');
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    animatedElements.forEach(el => {
        scrollObserver.observe(el);
    });

    /* ==========================================================================
       GLASS-CARD MOUSE MOVE GLOW EFFECT
       ========================================================================== */
    const glassCards = document.querySelectorAll('.glass-card');
    glassCards.forEach(card => {
        card.classList.add('glow-card');
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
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
