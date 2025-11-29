// ===== SISTEMA DE NAVEGAÇÃO =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Sistema InfoMorita iniciado!');
    
    const menuItems = document.querySelectorAll('.menu-item');
    const contentSections = document.querySelectorAll('.content-section');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            
            // Remove a classe active de todos os itens do menu
            menuItems.forEach(i => i.classList.remove('active'));
            
            // Adiciona a classe active ao item clicado
            this.classList.add('active');
            
            // Esconde todas as seções de conteúdo
            contentSections.forEach(section => section.classList.remove('active'));
            
            // Mostra a seção de conteúdo correspondente
            document.getElementById(target).classList.add('active');
            
            console.log(`📱 Navegando para: ${target}`);
        });
    });
    
    // Ativar o primeiro item do menu por padrão
    if (menuItems.length > 0) {
        menuItems[0].click();
    }
    
    // Inicializar sistemas
    initializeThemeSystem();
    initializeZoomControls();
    initializeSocialLinks();
    initializeSearchSystem();
    initializeCardsInteractivity();
    loadUserInfo();
});

// ===== CONTROLES DE ZOOM =====
function initializeZoomControls() {
    const zoomIn = document.getElementById('zoom-in');
    const zoomOut = document.getElementById('zoom-out');
    
    let currentZoom = 100;
    
    if (zoomIn && zoomOut) {
        zoomIn.addEventListener('click', function() {
            if (currentZoom < 150) {
                currentZoom += 10;
                document.body.style.transform = `scale(${currentZoom / 100})`;
                document.body.style.transformOrigin = 'top center';
                showNotification(`Zoom: ${currentZoom}%`, 'info');
            } else {
                showNotification('Zoom máximo atingido (150%)', 'info');
            }
        });
        
        zoomOut.addEventListener('click', function() {
            if (currentZoom > 80) {
                currentZoom -= 10;
                document.body.style.transform = `scale(${currentZoom / 100})`;
                document.body.style.transformOrigin = 'top center';
                showNotification(`Zoom: ${currentZoom}%`, 'info');
            } else {
                showNotification('Zoom mínimo atingido (80%)', 'info');
            }
        });

        console.log('✅ Controles de zoom inicializados');
    } else {
        console.log('❌ Controles de zoom não encontrados');
    }
}

// ===== REDES SOCIAIS =====
function initializeSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.querySelector('i').className.split('-')[1];
            showNotification(`Abrindo ${platform}...`, 'info');
        });
    });
}

// ===== SISTEMA DE PESQUISA =====
function initializeSearchSystem() {
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    
    // Itens que podem ser pesquisados (exemplo)
    const searchableItems = [
        { title: 'Horário de Aulas', section: 'inicio', keywords: ['horario', 'aula', 'tempo'] },
        { title: 'Eventos e Notícias', section: 'inicio', keywords: ['evento', 'noticia', 'visita'] },
        { title: 'Chat de Suporte', section: 'inicio', keywords: ['chat', 'suporte', 'ajuda'] },
        { title: 'Professores', section: 'cursos', keywords: ['professor', 'docente', 'contato'] },
        { title: 'Calendário Acadêmico', section: 'cursos', keywords: ['calendario', 'data', 'evento'] },
        { title: 'Biblioteca Digital', section: 'biblioteca', keywords: ['biblioteca', 'livro', 'acervo'] },
        { title: 'Configurações de Perfil', section: 'configuracoes', keywords: ['configuração', 'perfil', 'editar'] }
    ];
    
    function performSearch() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        
        if (!searchTerm) {
            showNotification('Digite algo para pesquisar', 'warning');
            return;
        }
        
        // Encontrar itens correspondentes
        const results = searchableItems.filter(item => 
            item.title.toLowerCase().includes(searchTerm) ||
            item.keywords.some(keyword => keyword.includes(searchTerm))
        );
        
        if (results.length > 0) {
            const firstResult = results[0];
            showNotification(`Encontrado: ${firstResult.title}`, 'success');
            
            // Navegar para a seção correspondente
            const menuItem = document.querySelector(`[data-target="${firstResult.section}"]`);
            if (menuItem) {
                menuItem.click();
            }
            
            // Destacar o card correspondente
            highlightSearchResult(firstResult.title);
        } else {
            showNotification('Nenhum resultado encontrado', 'error');
        }
    }
    
    function highlightSearchResult(title) {
        // Remover destaque anterior
        document.querySelectorAll('.cps-card').forEach(card => {
            card.style.boxShadow = '';
            card.style.borderColor = '';
        });
        
        // Encontrar e destacar o card correspondente
        const cards = document.querySelectorAll('.cps-card');
        cards.forEach(card => {
            const cardTitle = card.querySelector('h3').textContent;
            if (cardTitle === title) {
                card.style.boxShadow = '0 0 20px rgba(0, 120, 215, 0.5)';
                card.style.borderColor = 'var(--cps-azul-claro)';
                
                // Scroll suave para o card
                card.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                });
            }
        });
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        // Auto-complete simples
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            if (searchTerm.length > 2) {
                const suggestions = searchableItems.filter(item => 
                    item.title.toLowerCase().includes(searchTerm)
                ).slice(0, 3);
                
                // Aqui você poderia implementar um dropdown de sugestões
                if (suggestions.length > 0) {
                    console.log('Sugestões:', suggestions.map(s => s.title));
                }
            }
        });
    }
    
    console.log('✅ Sistema de pesquisa inicializado');
}


// ===== INTERATIVIDADE DOS CARDS =====
function initializeCardsInteractivity() {
    const cards = document.querySelectorAll('.cps-card');
    
    cards.forEach(card => {
        // Efeito hover
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 12px 30px rgba(0, 120, 215, 0.15)';
            
            // Efeito no ícone
            const icon = this.querySelector('.card-header i');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(5deg)';
                icon.style.color = 'var(--cps-azul-medio)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
            
            // Reset do ícone
            const icon = this.querySelector('.card-header i');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0)';
                icon.style.color = '';
            }
        });
        
        // Clique no card (exceto nos botões)
        card.addEventListener('click', function(e) {
            if (!e.target.classList.contains('cps-button')) {
                const title = this.querySelector('h3').textContent;
                showNotification(`Abrindo ${title}...`, 'info');
            }
        });
        
        // Prevenir duplo clique quando o botão for clicado
        const button = card.querySelector('.cps-button');
        if (button) {
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                showNotification('Redirecionando...', 'info');
            });
        }
    });
}

// ===== CARREGAR INFORMAÇÕES DO USUÁRIO =====
function loadUserInfo() {
    const userData = localStorage.getItem('alunoLogado');
    const userInfo = document.querySelector('.user-info');
    
    if (userData && userInfo) {
        try {
            const user = JSON.parse(userData);
            userInfo.innerHTML = `
                <div class="user-welcome" style="
                    background: var(--cps-azul-claro);
                    color: white;
                    padding: 8px 16px;
                    border-radius: 20px;
                    font-size: 0.9rem;
                    box-shadow: 0 2px 8px rgba(0,120,215,0.3);
                ">
                    <div style="font-weight: 600;">👋 Bem-vindo, ${user.nome.split(' ')[0]}</div>
                    <div style="font-size: 0.8rem; opacity: 0.9;">RM: ${user.rm}</div>
                </div>
            `;
        } catch (error) {
            console.error('❌ Erro ao carregar informações do usuário:', error);
            userInfo.innerHTML = `
                <div class="user-welcome" style="
                    background: var(--cps-azul-claro);
                    color: white;
                    padding: 8px 16px;
                    border-radius: 20px;
                    font-size: 0.9rem;
                ">
                    👋 Bem-vindo ao InfoMorita
                </div>
            `;
        }
    } else if (userInfo) {
        userInfo.innerHTML = `
            <div class="user-welcome" style="
                background: var(--cps-azul-claro);
                color: white;
                padding: 8px 16px;
                border-radius: 20px;
                font-size: 0.9rem;
            ">
                👋 Bem-vindo ao InfoMorita
            </div>
        `;
    }
}

// ===== SISTEMA DE NOTIFICAÇÕES =====
function showNotification(message, type = 'info') {
    // Remover notificação existente
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        info: 'info-circle',
        warning: 'exclamation-triangle'
    };
    
    const colors = {
        success: '#107C10',
        error: '#D13438',
        info: '#0078D7',
        warning: '#FFB900'
    };
    
    notification.innerHTML = `
        <i class="fas fa-${icons[type]}" style="margin-right: 8px;"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideInRight 0.3s ease;
        font-family: 'Open Sans', sans-serif;
        font-size: 0.9rem;
        font-weight: 500;
        max-width: 300px;
    `;
    
    // Adicionar estilos de animação
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Auto-remover após 4 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// ===== FUNÇÕES AUXILIARES =====
function navigateTo(page) {
    console.log(`📍 Navegando para: ${page}`);
    showNotification(`Abrindo ${page}...`, 'info');
}

// Efeito de digitação no título (opcional)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Inicializar quando a página carregar
window.addEventListener('load', function() {
    // Efeito de digitação no título (opcional)
    const title = document.querySelector('.content-header h1');
    if (title && document.documentElement.getAttribute('data-theme') === 'light') {
        const originalText = title.innerText;
        setTimeout(() => {
            typeWriter(title, originalText, 80);
        }, 500);
    }
    
    // Mostrar mensagem de boas-vindas
    setTimeout(() => {
        const userData = localStorage.getItem('alunoLogado');
        if (userData) {
            const user = JSON.parse(userData);
            showNotification(`Bem-vindo de volta, ${user.nome.split(' ')[0]}! 🎓`, 'success');
        } else {
            showNotification('Bem-vindo ao InfoMorita! 🌟', 'info');
        }
    }, 1000);
});

// ===== OTIMIZAÇÕES DE PERFORMANCE =====
// Debounce para eventos de redimensionamento
let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        console.log('🔄 Janela redimensionada');
    }, 250);
});

// Preload de recursos importantes
function preloadResources() {
    const images = [
        'logo-governo-do-estado-sp.png',
        'centro-paula-souza-logo.svg',
        'Etec.png'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Iniciar preload
preloadResources();