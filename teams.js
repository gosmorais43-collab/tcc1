document.addEventListener('DOMContentLoaded', function() {
    // Dados das equipes por turma
    const teamsData = {
        courses: {
            automacao: {
                name: "Automação Industrial",
                classes: {
                    "1A": {
                        name: "1º Automação A",
                        teams: [
                            {
                                id: 1,
                                name: "Matemática Aplicada",
                                subject: "Matemática",
                                teacher: "Prof. Carlos Silva",
                                members: 35,
                                channels: 6,
                                files: 24,
                                lastActivity: "2 horas atrás",
                                icon: "M",
                                iconClass: "math",
                                channelsList: ["Geral", "Exercícios", "Provas", "Dúvidas", "Materiais", "Trabalhos"]
                            },
                            {
                                id: 2,
                                name: "Física - Mecânica",
                                subject: "Física",
                                teacher: "Prof. Ana Santos",
                                members: 35,
                                channels: 5,
                                files: 18,
                                lastActivity: "1 hora atrás",
                                icon: "F",
                                iconClass: "physics",
                                channelsList: ["Geral", "Laboratório", "Exercícios", "Teoria", "Provas"]
                            },
                            {
                                id: 3,
                                name: "Português Técnico",
                                subject: "Português",
                                teacher: "Prof. Maria Oliveira",
                                members: 35,
                                channels: 4,
                                files: 15,
                                lastActivity: "4 horas atrás",
                                icon: "P",
                                iconClass: "portuguese",
                                channelsList: ["Geral", "Redação", "Gramática", "Literatura"]
                            },
                            {
                                id: 4,
                                name: "História da Tecnologia",
                                subject: "História",
                                teacher: "Prof. Roberto Lima",
                                members: 35,
                                channels: 3,
                                files: 12,
                                lastActivity: "1 dia atrás",
                                icon: "H",
                                iconClass: "history",
                                channelsList: ["Geral", "Pesquisas", "Discussões"]
                            }
                        ]
                    },
                    "1B": {
                        name: "1º Automação B",
                        teams: [
                            {
                                id: 5,
                                name: "Matemática Básica",
                                subject: "Matemática",
                                teacher: "Prof. João Costa",
                                members: 32,
                                channels: 5,
                                files: 20,
                                lastActivity: "3 horas atrás",
                                icon: "M",
                                iconClass: "math",
                                channelsList: ["Geral", "Exercícios", "Provas", "Dúvidas", "Materiais"]
                            },
                            {
                                id: 6,
                                name: "Inglês Técnico",
                                subject: "Inglês",
                                teacher: "Prof. Lisa Johnson",
                                members: 32,
                                channels: 4,
                                files: 16,
                                lastActivity: "6 horas atrás",
                                icon: "I",
                                iconClass: "english",
                                channelsList: ["Geral", "Conversação", "Vocabulário", "Exercícios"]
                            },
                            {
                                id: 7,
                                name: "Química Aplicada",
                                subject: "Química",
                                teacher: "Prof. Paula Rodrigues",
                                members: 32,
                                channels: 4,
                                files: 14,
                                lastActivity: "2 dias atrás",
                                icon: "Q",
                                iconClass: "chemistry",
                                channelsList: ["Geral", "Laboratório", "Experimentos", "Teoria"]
                            }
                        ]
                    },
                    "2A": {
                        name: "2º Automação A",
                        teams: [
                            {
                                id: 8,
                                name: "CLP e Automação",
                                subject: "Automação",
                                teacher: "Prof. Ricardo Alves",
                                members: 30,
                                channels: 6,
                                files: 28,
                                lastActivity: "30 minutos atrás",
                                icon: "A",
                                iconClass: "physics",
                                channelsList: ["Geral", "Programação", "Projetos", "Laboratório", "Dúvidas", "Materiais"]
                            },
                            {
                                id: 9,
                                name: "Eletrônica Digital",
                                subject: "Eletrônica",
                                teacher: "Prof. Fernando Souza",
                                members: 30,
                                channels: 5,
                                files: 22,
                                lastActivity: "1 hora atrás",
                                icon: "E",
                                iconClass: "physics",
                                channelsList: ["Geral", "Circuitos", "Simulações", "Provas", "Trabalhos"]
                            }
                        ]
                    }
                }
            },
            desenvolvimento: {
                name: "Desenvolvimento de Sistemas",
                classes: {
                    "1A": {
                        name: "1º Desenvolvimento A",
                        teams: [
                            {
                                id: 10,
                                name: "Algoritmos e Lógica",
                                subject: "Programação",
                                teacher: "Prof. André Lima",
                                members: 40,
                                channels: 5,
                                files: 20,
                                lastActivity: "1 hora atrás",
                                icon: "A",
                                iconClass: "math",
                                channelsList: ["Geral", "Exercícios", "Projetos", "Dúvidas", "Materiais"]
                            }
                        ]
                    }
                }
            }
        },
        activities: [
            {
                id: 1,
                team: "Matemática Aplicada",
                type: "assignment",
                description: "Nova atividade: Exercícios de Álgebra",
                time: "10 minutos atrás",
                icon: "📝"
            },
            {
                id: 2,
                team: "Física - Mecânica",
                type: "file",
                description: "Novo material: Apostila de Dinâmica",
                time: "1 hora atrás",
                icon: "📁"
            },
            {
                id: 3,
                team: "Português Técnico",
                type: "announcement",
                description: "Lembrete: Prova na próxima semana",
                time: "2 horas atrás",
                icon: "📢"
            },
            {
                id: 4,
                team: "CLP e Automação",
                type: "message",
                description: "Novo debate: Aplicações industriais",
                time: "3 horas atrás",
                icon: "💬"
            }
        ]
    };

    // Estado atual
    let currentCourse = 'automacao';
    let currentClass = '1A';
    let currentTheme = localStorage.getItem('theme') || 'dark';

    // Inicializar a página
    initTeams();

    function initTeams() {
        // Aplicar tema salvo
        applyTheme(currentTheme);
        
        // Configurar eventos dos selects
        setupEventListeners();
        
        // Carregar dados iniciais
        loadClassData();
        
        // Configurar busca
        setupSearch();
        
        // Configurar toggle de tema
        setupThemeToggle();
    }

    function setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        const toggleIcon = themeToggle.querySelector('.toggle-icon');
        
        // Atualizar ícone baseado no tema atual
        updateToggleIcon();
        
        themeToggle.addEventListener('click', function() {
            currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(currentTheme);
            updateToggleIcon();
            localStorage.setItem('theme', currentTheme);
        });
        
        function updateToggleIcon() {
            toggleIcon.textContent = currentTheme === 'dark' ? '🌙' : '☀️';
            themeToggle.classList.toggle('active', currentTheme === 'light');
        }
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        
        // Atualizar gradientes específicos para modo claro
        if (theme === 'light') {
            document.body.style.background = 'linear-gradient(135deg, var(--cinza-claro), #e6f2ff)';
        } else {
            document.body.style.background = 'linear-gradient(135deg, var(--azul-bg), #16213e)';
        }
    }

    function setupEventListeners() {
        // Seletor de curso
        document.getElementById('courseSelect').addEventListener('change', function() {
            currentCourse = this.value;
            updateClassOptions();
            loadClassData();
        });

        // Seletor de turma
        document.getElementById('classSelect').addEventListener('change', function() {
            currentClass = this.value;
            loadClassData();
        });

        // Botão de atualizar
        document.getElementById('refreshBtn').addEventListener('click', function() {
            this.innerHTML = '<span class="btn-icon">⏳</span> Atualizando...';
            setTimeout(() => {
                this.innerHTML = '<span class="btn-icon">🔄</span> Atualizar';
                loadClassData();
                alert('Equipes atualizadas com sucesso!');
            }, 1000);
        });

        // Modal
        const modal = document.getElementById('teamModal');
        const closeModal = document.querySelector('.close-modal');
        
        closeModal.addEventListener('click', function() {
            modal.style.display = 'none';
        });
        
        window.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    function updateClassOptions() {
        const classSelect = document.getElementById('classSelect');
        const classes = teamsData.courses[currentCourse].classes;
        
        classSelect.innerHTML = '';
        
        Object.keys(classes).forEach(classKey => {
            const option = document.createElement('option');
            option.value = classKey;
            option.textContent = classes[classKey].name;
            classSelect.appendChild(option);
        });
        
        currentClass = Object.keys(classes)[0];
    }

    function loadClassData() {
        const classData = teamsData.courses[currentCourse].classes[currentClass];
        
        if (!classData) return;
        
        // Atualizar estatísticas
        updateStatistics(classData);
        
        // Renderizar equipes
        renderTeams(classData.teams);
        
        // Renderizar atividades
        renderActivities();
        
        // Atualizar header
        document.getElementById('currentClass').textContent = classData.name;
        document.getElementById('activeTeams').textContent = classData.teams.length;
    }

    function updateStatistics(classData) {
        const teams = classData.teams;
        
        const totalChannels = teams.reduce((sum, team) => sum + team.channels, 0);
        const totalFiles = teams.reduce((sum, team) => sum + team.files, 0);
        const uniqueTeachers = new Set(teams.map(team => team.teacher)).size;
        
        document.getElementById('activeChannels').textContent = totalChannels;
        document.getElementById('totalTeachers').textContent = uniqueTeachers;
        document.getElementById('totalFiles').textContent = totalFiles;
        document.getElementById('pendingActivities').textContent = teamsData.activities.length;
    }

    function renderTeams(teams) {
        const grid = document.getElementById('teamsGrid');
        grid.innerHTML = '';

        teams.forEach(team => {
            const card = document.createElement('div');
            card.className = 'team-card';
            card.onclick = () => openTeamModal(team);
            
            card.innerHTML = `
                <div class="team-header">
                    <div class="team-icon ${team.iconClass}">${team.icon}</div>
                    <div class="team-info">
                        <h3>${team.name}</h3>
                        <div class="team-subject">${team.subject} • ${team.teacher}</div>
                    </div>
                </div>
                <div class="team-content">
                    <div class="team-stats">
                        <div class="team-stat">
                            <div class="stat-number">${team.members}</div>
                            <div class="stat-label">Membros</div>
                        </div>
                        <div class="team-stat">
                            <div class="stat-number">${team.channels}</div>
                            <div class="stat-label">Canais</div>
                        </div>
                        <div class="team-stat">
                            <div class="stat-number">${team.files}</div>
                            <div class="stat-label">Arquivos</div>
                        </div>
                        <div class="team-stat">
                            <div class="stat-number">${team.lastActivity.split(' ')[0]}</div>
                            <div class="stat-label">Atividade</div>
                        </div>
                    </div>
                    <div class="team-channels">
                        <div class="channels-title">
                            <span>📌</span>
                            Canais Principais
                        </div>
                        <div class="channels-list">
                            ${team.channelsList.slice(0, 3).map(channel => 
                                `<span class="channel-tag">${channel}</span>`
                            ).join('')}
                            ${team.channelsList.length > 3 ? 
                                `<span class="channel-tag">+${team.channelsList.length - 3}</span>` : ''
                            }
                        </div>
                    </div>
                </div>
                <div class="team-actions">
                    <button class="team-btn" onclick="event.stopPropagation(); openTeamsLink('team')">
                        <span>🔗</span>
                        Acessar
                    </button>
                    <button class="team-btn primary" onclick="event.stopPropagation(); openTeamModal(${team.id})">
                        <span>📋</span>
                        Detalhes
                    </button>
                </div>
            `;
            
            grid.appendChild(card);
        });
    }

    function renderActivities() {
        const timeline = document.getElementById('activityTimeline');
        timeline.innerHTML = '';

        teamsData.activities.forEach(activity => {
            const item = document.createElement('div');
            item.className = 'activity-item';
            
            item.innerHTML = `
                <div class="activity-icon">
                    ${activity.icon}
                </div>
                <div class="activity-content">
                    <div class="activity-title">${activity.team}</div>
                    <div class="activity-desc">${activity.description}</div>
                </div>
                <div class="activity-time">${activity.time}</div>
            `;
            
            timeline.appendChild(item);
        });
    }

    function setupSearch() {
        const searchInput = document.getElementById('searchTeams');
        
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const classData = teamsData.courses[currentCourse].classes[currentClass];
            const filteredTeams = classData.teams.filter(team => 
                team.name.toLowerCase().includes(searchTerm) ||
                team.subject.toLowerCase().includes(searchTerm) ||
                team.teacher.toLowerCase().includes(searchTerm)
            );
            
            renderTeams(filteredTeams);
        });
    }

    // Funções globais
    window.openTeamModal = function(team) {
        if (typeof team === 'number') {
            // Se team é um ID, encontrar o objeto
            const classData = teamsData.courses[currentCourse].classes[currentClass];
            team = classData.teams.find(t => t.id === team);
        }
        
        if (!team) return;
        
        const modal = document.getElementById('teamModal');
        const modalContent = document.getElementById('modalContent');
        
        modalContent.innerHTML = `
            <div class="team-details">
                <div class="team-detail-header">
                    <div class="team-detail-icon ${team.iconClass}">${team.icon}</div>
                    <div class="team-detail-info">
                        <h2>${team.name}</h2>
                        <div class="team-detail-subject">${team.subject} • ${team.teacher}</div>
                    </div>
                </div>
                
                <div class="detail-grid">
                    <div class="detail-item">
                        <strong>Membros:</strong> ${team.members} alunos
                    </div>
                    <div class="detail-item">
                        <strong>Canais:</strong> ${team.channels} ativos
                    </div>
                    <div class="detail-item">
                        <strong>Arquivos:</strong> ${team.files} compartilhados
                    </div>
                    <div class="detail-item">
                        <strong>Última atividade:</strong> ${team.lastActivity}
                    </div>
                </div>
                
                <div class="channels-section">
                    <h3>📌 Todos os Canais</h3>
                    <div class="channels-grid">
                        ${team.channelsList.map(channel => 
                            `<div class="channel-item">${channel}</div>`
                        ).join('')}
                    </div>
                </div>
                
                <div style="margin-top: 20px; display: flex; gap: 10px;">
                    <button class="team-btn primary" style="flex: 1;" onclick="openTeamsLink('team')">
                        <span>🔗</span>
                        Entrar na Equipe
                    </button>
                    <button class="team-btn" onclick="document.getElementById('teamModal').style.display='none'">
                        Fechar
                    </button>
                </div>
            </div>
        `;
        
        modal.style.display = 'block';
    };

    window.openTeamsLink = function(type) {
        const messages = {
            'general': 'Abrindo equipe geral da turma no Teams...',
            'assignments': 'Abrindo atividades no Teams...',
            'materials': 'Abrindo materiais no Teams...',
            'calendar': 'Abrindo calendário no Teams...',
            'team': 'Abrindo equipe no Teams...'
        };
        
        alert(messages[type] || 'Redirecionando para o Microsoft Teams...');
        // Em implementação real, aqui iria window.open() ou similar
    };
});