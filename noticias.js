// ===== SISTEMA DE TEMA CLARO/ESCURO =====
function initializeThemeSystem() {
    // Verificar preferência salva
    function getThemePreference() {
        const savedTheme = localStorage.getItem('cps-theme');
        if (savedTheme) {
            return savedTheme;
        }
        // Verificar preferência do sistema
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
            return 'light';
        }
        return 'dark';
    }

    // Aplicar o tema
    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('cps-theme', theme);
        updateThemeButton(theme);
    }

    // Atualizar texto do botão
    function updateThemeButton(theme) {
        const themeText = document.querySelector('.theme-text');
        const themeIcon = document.querySelector('.theme-icon');
        
        if (themeText && themeIcon) {
            if (theme === 'light') {
                themeText.textContent = 'Modo Escuro';
                themeIcon.className = 'theme-icon fas fa-moon';
            } else {
                themeText.textContent = 'Modo Claro';
                themeIcon.className = 'theme-icon fas fa-sun';
            }
        }
    }

    // Alternar entre temas
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    }

    // Adicionar evento de clique
    function bindThemeEvents() {
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', toggleTheme);
        }
    }

    // Escutar mudanças de tema do sistema
    function watchSystemTheme() {
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', e => {
                if (!localStorage.getItem('cps-theme')) {
                    applyTheme(e.matches ? 'light' : 'dark');
                }
            });
        }
    }

    // Inicializar
    function init() {
        const theme = getThemePreference();
        applyTheme(theme);
        bindThemeEvents();
        watchSystemTheme();
    }

    init();
}

// ===== DADOS DAS NOTÍCIAS =====
const newsData = {
    featured: {
        id: 1,
        title: "Feira de Ciências 2024 - Inscrições Abertas!",
        category: "events",
        excerpt: "Participe da maior feira de ciências da escola com projetos inovadores. Premiação especial para os melhores trabalhos.",
        image: "🔬",
        date: "25/04/2024",
        author: "Coordenação de Ciências",
        content: `
            <h1>Feira de Ciências 2024</h1>
            <div class="news-meta">
                <span><i class="fas fa-calendar"></i> 25 de Abril de 2024</span>
                <span><i class="fas fa-user"></i> Coordenação de Ciências</span>
            </div>
            
            <div class="news-content-full">
                <p>Estão abertas as inscrições para a Feira de Ciências 2024, o maior evento científico da nossa escola!</p>
                
                <h2><i class="fas fa-list"></i> Como Participar</h2>
                <ul>
                    <li>Inscrições até 15 de Maio</li>
                    <li>Projetos individuais ou em grupo (máx. 4 pessoas)</li>
                    <li>Temas livres ou sugeridos pelos professores</li>
                </ul>
                
                <h2><i class="fas fa-trophy"></i> Premiação</h2>
                <ul>
                    <li>1º Lugar: Tablet + Medalha</li>
                    <li>2º Lugar: Fone Bluetooth + Medalha</li>
                    <li>3º Lugar: Kit Ciências + Medalha</li>
                    <li>Menção Honrosa: Certificado</li>
                </ul>
                
                <h2><i class="fas fa-calendar-alt"></i> Cronograma</h2>
                <ul>
                    <li>Inscrições: 25/04 a 15/05</li>
                    <li>Desenvolvimento: 16/05 a 20/06</li>
                    <li>Apresentação: 25/06 (Auditório Principal)</li>
                </ul>
                
                <p>Não perca essa oportunidade de mostrar seu talento científico!</p>
            </div>
        `
    },
    news: [
        {
            id: 2,
            title: "Passeio ao Museu de Ciências",
            category: "trips",
            excerpt: "Visita técnica ao Museu de Ciências com atividades interativas para todos os alunos.",
            image: "🏛️",
            date: "20/04/2024",
            author: "Coordenação Pedagógica",
            content: "Conteúdo detalhado sobre o passeio ao Museu de Ciências..."
        },
        {
            id: 3,
            title: "Campeonato de Matemática",
            category: "academic",
            excerpt: "Inscrições abertas para o campeonato interno de matemática. Premiação especial!",
            image: "🧮",
            date: "18/04/2024",
            author: "Departamento de Matemática",
            content: "Conteúdo detalhado sobre o campeonato de matemática..."
        },
        {
            id: 4,
            title: "Jogos Escolares 2024",
            category: "sports",
            excerpt: "Competição esportiva entre as turmas. Modalidades: futsal, vôlei e basquete.",
            image: "⚽",
            date: "22/04/2024",
            author: "Departamento de Educação Física",
            content: "Conteúdo detalhado sobre os jogos escolares..."
        },
        {
            id: 5,
            title: "Festival de Teatro",
            category: "cultural",
            excerpt: "Apresentações teatrais dos alunos. Inscrições abertas para participantes.",
            image: "🎭",
            date: "28/04/2024",
            author: "Departamento de Artes",
            content: "Conteúdo detalhado sobre o festival de teatro..."
        },
        {
            id: 6,
            title: "Visita à Empresa de Tecnologia",
            category: "trips",
            excerpt: "Passeio técnico para conhecer o funcionamento de uma empresa de TI.",
            image: "💻",
            date: "30/04/2024",
            author: "Coordenação do Curso de TI",
            content: "Conteúdo detalhado sobre a visita técnica..."
        }
    ],
    events: [
        {
            id: 1,
            title: "Feira de Ciências",
            date: "25/06/2024",
            time: "08:00 - 17:00",
            location: "Auditório Principal"
        },
        {
            id: 2,
            title: "Passeio ao Museu",
            date: "20/05/2024",
            time: "07:30 - 13:00",
            location: "Museu de Ciências"
        },
        {
            id: 3,
            title: "Campeonato de Matemática",
            date: "15/05/2024",
            time: "14:00 - 17:00",
            location: "Sala de Aula 101"
        },
        {
            id: 4,
            title: "Jogos Escolares",
            date: "10/05/2024",
            time: "08:00 - 18:00",
            location: "Quadra Poliesportiva"
        }
    ]
};

// ===== INICIALIZAÇÃO DA PÁGINA =====
function initNews() {
    console.log('📰 Inicializando página de notícias...');
    
    // Preencher estatísticas
    if (document.getElementById('activeNews')) {
        document.getElementById('activeNews').textContent = newsData.news.length + 1;
    }
    if (document.getElementById('nextEvent')) {
        document.getElementById('nextEvent').textContent = newsData.events[0].title;
    }
    
    // Preencher notícia em destaque
    renderFeaturedNews();
    
    // Preencher grid de notícias
    renderNewsGrid();
    
    // Preencher timeline de eventos
    renderEventsTimeline();
    
    // Configurar data de atualização
    if (document.getElementById('lastUpdate')) {
        document.getElementById('lastUpdate').textContent = new Date().toLocaleDateString('pt-BR');
    }
    
    // Configurar eventos
    configurarEventos();
}

// ===== RENDERIZAÇÃO DOS COMPONENTES =====
function renderFeaturedNews() {
    const container = document.getElementById('featuredNews');
    if (!container) return;
    
    const featured = newsData.featured;
    container.innerHTML = `
        <div class="featured-content">
            <div class="featured-image">
                ${featured.image}
            </div>
            <div class="featured-info">
                <span class="featured-badge">Destaque</span>
                <h2 class="featured-title">${featured.title}</h2>
                <p class="featured-excerpt">${featured.excerpt}</p>
                <div class="featured-meta">
                    <span><i class="fas fa-calendar"></i> ${featured.date}</span>
                    <span><i class="fas fa-user"></i> ${featured.author}</span>
                </div>
                <button class="cps-btn cps-btn-primary" onclick="openNewsModal(${featured.id})">
                    <i class="fas fa-book-reader"></i>
                    Ler Mais
                </button>
            </div>
        </div>
    `;
}

function renderNewsGrid() {
    const grid = document.getElementById('newsGrid');
    if (!grid) return;

    grid.innerHTML = '';

    newsData.news.forEach(news => {
        const categoryNames = {
            'events': 'Eventos',
            'trips': 'Passeios',
            'academic': 'Acadêmico',
            'sports': 'Esportes',
            'cultural': 'Cultural'
        };

        const card = document.createElement('div');
        card.className = 'news-card cps-card';
        card.onclick = () => openNewsModal(news.id);
        
        card.innerHTML = `
            <div class="news-image">
                ${news.image}
            </div>
            <div class="news-content">
                <span class="news-category">${categoryNames[news.category]}</span>
                <h3 class="news-title">${news.title}</h3>
                <p class="news-excerpt">${news.excerpt}</p>
                <div class="news-meta">
                    <span><i class="fas fa-calendar"></i> ${news.date}</span>
                    <span><i class="fas fa-user"></i> ${news.author}</span>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

function renderEventsTimeline() {
    const timeline = document.getElementById('eventsTimeline');
    if (!timeline) return;

    timeline.innerHTML = '';

    newsData.events.forEach(event => {
        const [day, month, year] = event.date.split('/');
        const monthNames = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
        
        const eventItem = document.createElement('div');
        eventItem.className = 'event-item';
        
        eventItem.innerHTML = `
            <div class="event-date">
                <div class="event-day">${day}</div>
                <div class="event-month">${monthNames[parseInt(month) - 1]}</div>
            </div>
            <div class="event-info">
                <h3>${event.title}</h3>
                <p><i class="fas fa-map-marker-alt"></i> ${event.location}</p>
            </div>
            <div class="event-time">
                <span><i class="fas fa-clock"></i> ${event.time}</span>
            </div>
        `;
        
        timeline.appendChild(eventItem);
    });
}

// ===== CONFIGURAÇÃO DE EVENTOS =====
function configurarEventos() {
    // Filtro de categoria
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function() {
            const category = this.value;
            filterNewsByCategory(category);
        });
    }
    
    // Busca de notícias
    const searchNews = document.getElementById('searchNews');
    if (searchNews) {
        searchNews.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            searchNews(searchTerm);
        });
    }
    
    // Botão de atualizar
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Atualizando...';
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-sync-alt"></i> Atualizar';
                showNotification('Notícias atualizadas com sucesso!', 'success');
            }, 1000);
        });
    }
    
    // Modal
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.close-modal');
    
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            modals.forEach(modal => {
                modal.style.display = 'none';
            });
        });
    });
    
    window.addEventListener('click', function(event) {
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Botão de inscrição
    const subscribeBtn = document.querySelector('.subscribe-btn');
    if (subscribeBtn) {
        subscribeBtn.addEventListener('click', function() {
            showNotification('Inscrição realizada com sucesso! Você receberá as notícias por email.', 'success');
            document.getElementById('subscribeModal').style.display = 'none';
        });
    }
}

// ===== FUNÇÕES DE FILTRO E BUSCA =====
function filterNewsByCategory(category) {
    const allNews = [newsData.featured, ...newsData.news];
    const grid = document.getElementById('newsGrid');
    if (!grid) return;
    
    if (category === 'all') {
        renderNewsGrid();
        document.getElementById('featuredNews').style.display = 'block';
    } else {
        const filteredNews = allNews.filter(news => news.category === category);
        
        grid.innerHTML = '';
        filteredNews.forEach(news => {
            if (news.id === 1) { // Featured
                document.getElementById('featuredNews').style.display = 'block';
            } else {
                const categoryNames = {
                    'events': 'Eventos',
                    'trips': 'Passeios',
                    'academic': 'Acadêmico',
                    'sports': 'Esportes',
                    'cultural': 'Cultural'
                };

                const card = document.createElement('div');
                card.className = 'news-card cps-card';
                card.onclick = () => openNewsModal(news.id);
                
                card.innerHTML = `
                    <div class="news-image">
                        ${news.image}
                    </div>
                    <div class="news-content">
                        <span class="news-category">${categoryNames[news.category]}</span>
                        <h3 class="news-title">${news.title}</h3>
                        <p class="news-excerpt">${news.excerpt}</p>
                        <div class="news-meta">
                            <span><i class="fas fa-calendar"></i> ${news.date}</span>
                            <span><i class="fas fa-user"></i> ${news.author}</span>
                        </div>
                    </div>
                `;
                
                grid.appendChild(card);
            }
        });
        
        if (category !== 'all' && !filteredNews.some(news => news.id === 1)) {
            document.getElementById('featuredNews').style.display = 'none';
        }
    }
}

function searchNews(searchTerm) {
    const allNews = [newsData.featured, ...newsData.news];
    const grid = document.getElementById('newsGrid');
    if (!grid) return;
    
    if (searchTerm === '') {
        renderNewsGrid();
        document.getElementById('featuredNews').style.display = 'block';
        return;
    }
    
    const filteredNews = allNews.filter(news => 
        news.title.toLowerCase().includes(searchTerm) ||
        news.excerpt.toLowerCase().includes(searchTerm) ||
        news.author.toLowerCase().includes(searchTerm)
    );
    
    grid.innerHTML = '';
    filteredNews.forEach(news => {
        if (news.id === 1) { // Featured
            document.getElementById('featuredNews').style.display = 'block';
        } else {
            const categoryNames = {
                'events': 'Eventos',
                'trips': 'Passeios',
                'academic': 'Acadêmico',
                'sports': 'Esportes',
                'cultural': 'Cultural'
            };

            const card = document.createElement('div');
            card.className = 'news-card cps-card';
            card.onclick = () => openNewsModal(news.id);
            
            card.innerHTML = `
                <div class="news-image">
                    ${news.image}
                </div>
                <div class="news-content">
                    <span class="news-category">${categoryNames[news.category]}</span>
                    <h3 class="news-title">${news.title}</h3>
                    <p class="news-excerpt">${news.excerpt}</p>
                    <div class="news-meta">
                        <span><i class="fas fa-calendar"></i> ${news.date}</span>
                        <span><i class="fas fa-user"></i> ${news.author}</span>
                    </div>
                </div>
            `;
            
            grid.appendChild(card);
        }
    });
    
    if (searchTerm !== '' && !filteredNews.some(news => news.id === 1)) {
        document.getElementById('featuredNews').style.display = 'none';
    }
}

// ===== FUNÇÕES GLOBAIS =====
window.openNewsModal = function(newsId) {
    const allNews = [newsData.featured, ...newsData.news];
    const news = allNews.find(n => n.id === newsId);
    const modal = document.getElementById('newsModal');
    const modalContent = document.getElementById('modalContent');
    
    if (news && modal && modalContent) {
        modalContent.innerHTML = news.content || `
            <h1>${news.title}</h1>
            <div class="news-meta">
                <span><i class="fas fa-calendar"></i> ${news.date}</span>
                <span><i class="fas fa-user"></i> ${news.author}</span>
            </div>
            <div class="news-content-full">
                <p>${news.excerpt}</p>
                <p>Mais detalhes em breve...</p>
            </div>
        `;
        
        modal.style.display = 'flex';
    }
};

window.showCategory = function(category) {
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.value = category;
        filterNewsByCategory(category);
        
        // Scroll para a seção de notícias
        const newsSection = document.querySelector('.news-section');
        if (newsSection) {
            newsSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    }
};

window.showModal = function(type) {
    if (type === 'subscribe') {
        const modal = document.getElementById('subscribeModal');
        if (modal) {
            modal.style.display = 'flex';
        }
    }
};

// ===== FUNÇÃO DE NOTIFICAÇÃO =====
function showNotification(message, type = 'info') {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="notification-icon ${getNotificationIcon(type)}"></i>
            <span class="notification-text">${message}</span>
        </div>
    `;
    
    // Estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 15px 20px;
        border-radius: var(--border-radius);
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'fas fa-check-circle',
        'error': 'fas fa-exclamation-circle',
        'warning': 'fas fa-exclamation-triangle',
        'info': 'fas fa-info-circle'
    };
    return icons[type] || 'fas fa-info-circle';
}

function getNotificationColor(type) {
    const colors = {
        'success': 'var(--cps-verde)',
        'error': 'var(--cps-vermelho)',
        'warning': 'var(--cps-laranja)',
        'info': 'var(--cps-azul-claro)'
    };
    return colors[type] || 'var(--cps-azul-claro)';
}

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 DOM Carregado - Iniciando sistemas...');
    
    // Inicializar sistema de temas PRIMEIRO
    initializeThemeSystem();
    
    // Depois inicializar as notícias
    initNews();
    
    console.log('✅ Todos os sistemas inicializados!');
});