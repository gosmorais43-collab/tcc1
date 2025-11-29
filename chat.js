// ===== SISTEMA DE TEMA CLARO/ESCURO =====
function initializeThemeSystem() {
    console.log('🎨 Inicializando sistema de temas...');
    
    function getThemePreference() {
        const savedTheme = localStorage.getItem('site-theme');
        if (savedTheme) {
            return savedTheme;
        }
        return 'light'; // Padrão claro
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('site-theme', theme);
        updateThemeButton(theme);
        console.log(`🎨 Tema aplicado: ${theme}`);
    }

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

    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
        
        // Mostrar notificação
        showNotification(`Modo ${newTheme === 'light' ? 'claro' : 'escuro'} ativado`, 'success');
    }

    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    function init() {
        applyTheme(getThemePreference());
    }

    init();
}

// ===== SISTEMA DE CHAT =====
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar sistema de temas primeiro
    initializeThemeSystem();

    // Estado do chat
    let chatState = {
        currentDepartment: 'all',
        messages: [],
        isTyping: false,
        connectionStatus: 'online',
        attachedFiles: []
    };

    // Mensagens iniciais
    const initialMessages = [
        {
            id: 1,
            type: 'admin',
            text: 'Olá! Bem-vindo ao canal de comunicação com a diretoria escolar. Como podemos ajudá-lo hoje?',
            time: '10:00',
            department: 'all',
            status: 'delivered'
        },
        {
            id: 2,
            type: 'admin',
            text: 'Estamos aqui para esclarecer dúvidas, receber sugestões e ajudar no que for necessário.',
            time: '10:01',
            department: 'all',
            status: 'delivered'
        }
    ];

    // Input de arquivo oculto
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.id = 'fileInput';
    fileInput.style.display = 'none';
    fileInput.multiple = true;
    fileInput.accept = '.pdf,.doc,.docx,.jpg,.jpeg,.png,.txt';
    document.body.appendChild(fileInput);

    // Inicializar o chat
    initChat();

    function initChat() {
        // Carregar mensagens iniciais
        chatState.messages = [...initialMessages];
        renderMessages();
        
        // Configurar event listeners
        setupEventListeners();
        
        // Configurar departamentos
        setupDepartments();
        
        // Simular status online
        updateOnlineStatus();
    }

    function setupEventListeners() {
        // Input de mensagem
        const messageInput = document.getElementById('messageInput');
        
        messageInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });

        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });

        // Botão de enviar
        document.querySelector('.send-btn').addEventListener('click', sendMessage);

        // Input de arquivo
        fileInput.addEventListener('change', handleFileSelect);

        // Fechar modal ao clicar fora
        window.addEventListener('click', function(event) {
            const modal = document.getElementById('confirmModal');
            if (event.target === modal) {
                closeModal();
            }
        });

        // Esconder emoji picker ao clicar fora
        document.addEventListener('click', function(event) {
            const emojiPicker = document.getElementById('emojiPicker');
            if (!event.target.closest('.cps-button') && !event.target.closest('.emoji-picker')) {
                emojiPicker.style.display = 'none';
            }
        });
    }

    function setupDepartments() {
        const departmentItems = document.querySelectorAll('.department-item');
        
        departmentItems.forEach(item => {
            item.addEventListener('click', function() {
                // Remover active de todos
                departmentItems.forEach(i => i.classList.remove('active'));
                // Adicionar active ao clicado
                this.classList.add('active');
                
                const department = this.dataset.department;
                chatState.currentDepartment = department;
                filterMessagesByDepartment(department);
                
                // Mostrar notificação
                showNotification(`Setor alterado para: ${this.querySelector('h4').textContent}`, 'info');
            });
        });
    }

    function renderMessages() {
        const container = document.getElementById('messagesContainer');
        container.innerHTML = '';

        chatState.messages.forEach(message => {
            const messageElement = createMessageElement(message);
            container.appendChild(messageElement);
        });

        // Scroll para baixo
        scrollToBottom();
    }

    function createMessageElement(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${message.type}`;
        messageDiv.dataset.id = message.id;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = message.type === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-school"></i>';

        const content = document.createElement('div');
        content.className = 'message-content';

        const text = document.createElement('div');
        text.className = 'message-text';
        
        if (message.file) {
            // Mensagem com arquivo
            const fileElement = createFileElement(message.file);
            text.appendChild(fileElement);
            
            if (message.text) {
                const textElement = document.createElement('div');
                textElement.style.marginTop = '10px';
                textElement.textContent = message.text;
                text.appendChild(textElement);
            }
        } else {
            // Mensagem normal
            text.textContent = message.text;
        }

        const time = document.createElement('div');
        time.className = 'message-time';
        time.textContent = message.time;

        content.appendChild(text);
        content.appendChild(time);

        if (message.type === 'user') {
            const status = document.createElement('div');
            status.className = 'message-status';
            status.textContent = getStatusText(message.status);
            content.appendChild(status);
        }

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);

        return messageDiv;
    }

    function createFileElement(file) {
        const fileContainer = document.createElement('div');
        fileContainer.className = 'file-attachment';
        fileContainer.style.cssText = `
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 10px;
            background: rgba(0, 120, 215, 0.1);
            border-radius: 8px;
            border: 1px solid rgba(0, 120, 215, 0.3);
            margin-bottom: 5px;
        `;

        const fileIcon = document.createElement('div');
        fileIcon.className = 'file-icon';
        fileIcon.innerHTML = getFileIcon(file.type);
        fileIcon.style.cssText = `
            font-size: 1.5rem;
            color: var(--cps-azul-claro);
        `;

        const fileInfo = document.createElement('div');
        fileInfo.className = 'file-info';
        fileInfo.style.cssText = `
            flex: 1;
            min-width: 0;
        `;

        const fileName = document.createElement('div');
        fileName.className = 'file-name';
        fileName.textContent = file.name;
        fileName.style.cssText = `
            font-weight: 600;
            font-size: 0.9rem;
            color: var(--text-primary);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        `;

        const fileSize = document.createElement('div');
        fileSize.className = 'file-size';
        fileSize.textContent = formatFileSize(file.size);
        fileSize.style.cssText = `
            font-size: 0.8rem;
            color: var(--text-secondary);
            margin-top: 2px;
        `;

        const downloadBtn = document.createElement('button');
        downloadBtn.className = 'download-btn';
        downloadBtn.innerHTML = '<i class="fas fa-download"></i>';
        downloadBtn.style.cssText = `
            background: var(--cps-azul-claro);
            color: white;
            border: none;
            border-radius: 4px;
            padding: 6px 8px;
            cursor: pointer;
            transition: background 0.3s ease;
        `;

        downloadBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            downloadFile(file);
        });

        downloadBtn.addEventListener('mouseenter', function() {
            this.style.background = 'var(--cps-azul-medio)';
        });

        downloadBtn.addEventListener('mouseleave', function() {
            this.style.background = 'var(--cps-azul-claro)';
        });

        fileInfo.appendChild(fileName);
        fileInfo.appendChild(fileSize);
        fileContainer.appendChild(fileIcon);
        fileContainer.appendChild(fileInfo);
        fileContainer.appendChild(downloadBtn);

        return fileContainer;
    }

    function getFileIcon(fileType) {
        const iconMap = {
            'pdf': '📄',
            'doc': '📝',
            'docx': '📝',
            'jpg': '🖼️',
            'jpeg': '🖼️',
            'png': '🖼️',
            'txt': '📄',
            'default': '📎'
        };

        const extension = fileType.split('/').pop().toLowerCase();
        return iconMap[extension] || iconMap.default;
    }

    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    function downloadFile(file) {
        // Em um ambiente real, isso baixaria o arquivo do servidor
        // Aqui simulamos o download
        const url = URL.createObjectURL(file);
        const a = document.createElement('a');
        a.href = url;
        a.download = file.name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showNotification(`Download iniciado: ${file.name}`, 'success');
    }

    function getStatusText(status) {
        const statusMap = {
            'sending': 'Enviando...',
            'delivered': 'Entregue',
            'read': 'Lida'
        };
        return statusMap[status] || 'Enviando...';
    }

    function scrollToBottom() {
        const container = document.getElementById('messagesContainer');
        container.scrollTop = container.scrollHeight;
    }

    function sendMessage() {
        const input = document.getElementById('messageInput');
        const text = input.value.trim();

        // Verificar se há arquivos ou texto para enviar
        if (!text && chatState.attachedFiles.length === 0) {
            showNotification('Digite uma mensagem ou anexe um arquivo', 'warning');
            return;
        }

        // Criar nova mensagem
        const newMessage = {
            id: Date.now(),
            type: 'user',
            text: text,
            time: getCurrentTime(),
            department: chatState.currentDepartment,
            status: 'sending',
            files: [...chatState.attachedFiles]
        };

        // Se há arquivos, adicionar o primeiro como file principal para display
        if (chatState.attachedFiles.length > 0) {
            newMessage.file = chatState.attachedFiles[0];
        }

        // Adicionar à lista
        chatState.messages.push(newMessage);
        renderMessages();

        // Limpar input e arquivos
        input.value = '';
        input.style.height = 'auto';
        chatState.attachedFiles = [];
        updateAttachedFilesDisplay();

        // Simular envio
        simulateMessageSend(newMessage);

        // Simular resposta automática
        simulateAutoResponse();
    }

    function simulateMessageSend(message) {
        setTimeout(() => {
            const messageElement = document.querySelector(`.message[data-id="${message.id}"]`);
            if (messageElement) {
                const statusElement = messageElement.querySelector('.message-status');
                if (statusElement) {
                    statusElement.textContent = 'Entregue';
                }
            }
        }, 1000);
    }

    function simulateAutoResponse() {
        // Mostrar typing indicator
        showTypingIndicator();

        setTimeout(() => {
            hideTypingIndicator();

            const responses = [
                "Obrigado pela sua mensagem. Vamos analisar sua solicitação.",
                "Entendido! Nossa equipe entrará em contato em breve.",
                "Recebemos sua mensagem. Em que mais podemos ajudar?",
                "Agradecemos pelo contato. Estamos processando sua solicitação.",
                "Mensagem recebida com sucesso! Retornaremos em breve."
            ];

            const randomResponse = responses[Math.floor(Math.random() * responses.length)];

            const responseMessage = {
                id: Date.now() + 1,
                type: 'admin',
                text: randomResponse,
                time: getCurrentTime(),
                department: chatState.currentDepartment,
                status: 'delivered'
            };

            chatState.messages.push(responseMessage);
            renderMessages();
        }, 2000 + Math.random() * 2000);
    }

    function showTypingIndicator() {
        chatState.isTyping = true;
        const indicator = document.getElementById('typingIndicator');
        indicator.style.display = 'flex';
        scrollToBottom();
    }

    function hideTypingIndicator() {
        chatState.isTyping = false;
        const indicator = document.getElementById('typingIndicator');
        indicator.style.display = 'none';
    }

    function getCurrentTime() {
        const now = new Date();
        return now.getHours().toString().padStart(2, '0') + ':' + 
               now.getMinutes().toString().padStart(2, '0');
    }

    function filterMessagesByDepartment(department) {
        const messages = document.querySelectorAll('.message');
        
        messages.forEach(message => {
            if (department === 'all') {
                message.style.display = 'flex';
            } else {
                const messageDept = message.dataset.department;
                message.style.display = messageDept === department ? 'flex' : 'none';
            }
        });
    }

    function updateOnlineStatus() {
        // Simular mudanças no status online
        setInterval(() => {
            const onlineNow = document.getElementById('onlineNow');
            const responseTime = document.getElementById('responseTime');
            
            // Simular variação
            const onlineCount = Math.floor(Math.random() * 3) + 2; // 2-4 pessoas
            const responseMinutes = Math.floor(Math.random() * 10) + 10; // 10-19 min
            
            onlineNow.textContent = onlineCount;
            responseTime.textContent = responseMinutes + 'min';
        }, 30000);
    }

    // ===== SISTEMA DE ARQUIVOS =====
    function handleFileSelect(event) {
        const files = Array.from(event.target.files);
        
        if (files.length === 0) return;

        // Validar tamanho dos arquivos (limite de 10MB por arquivo)
        const maxSize = 10 * 1024 * 1024; // 10MB
        const validFiles = files.filter(file => {
            if (file.size > maxSize) {
                showNotification(`Arquivo ${file.name} excede o limite de 10MB`, 'error');
                return false;
            }
            return true;
        });

        if (validFiles.length === 0) return;

        // Adicionar arquivos válidos
        chatState.attachedFiles.push(...validFiles);
        updateAttachedFilesDisplay();

        // Mostrar notificação
        if (validFiles.length === 1) {
            showNotification(`Arquivo "${validFiles[0].name}" anexado`, 'success');
        } else {
            showNotification(`${validFiles.length} arquivos anexados`, 'success');
        }

        // Limpar input
        event.target.value = '';
    }

    function updateAttachedFilesDisplay() {
        // Remover display anterior de arquivos anexados
        const existingDisplay = document.getElementById('attachedFilesDisplay');
        if (existingDisplay) {
            existingDisplay.remove();
        }

        if (chatState.attachedFiles.length === 0) return;

        // Criar display de arquivos anexados
        const filesDisplay = document.createElement('div');
        filesDisplay.id = 'attachedFilesDisplay';
        filesDisplay.style.cssText = `
            padding: 10px;
            background: rgba(0, 120, 215, 0.05);
            border-radius: 8px;
            margin-bottom: 10px;
            border: 1px solid rgba(0, 120, 215, 0.2);
        `;

        const filesTitle = document.createElement('div');
        filesTitle.textContent = `Arquivos anexados (${chatState.attachedFiles.length}):`;
        filesTitle.style.cssText = `
            font-weight: 600;
            color: var(--cps-azul-escuro);
            margin-bottom: 8px;
            font-size: 0.9rem;
        `;

        const filesList = document.createElement('div');
        filesList.style.cssText = `
            display: flex;
            flex-direction: column;
            gap: 5px;
        `;

        chatState.attachedFiles.forEach((file, index) => {
            const fileItem = document.createElement('div');
            fileItem.style.cssText = `
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 5px;
                background: white;
                border-radius: 4px;
                border: 1px solid var(--border-color);
            `;

            const fileIcon = document.createElement('span');
            fileIcon.textContent = getFileIcon(file.type);
            fileIcon.style.fontSize = '1.2rem';

            const fileName = document.createElement('span');
            fileName.textContent = file.name;
            fileName.style.cssText = `
                flex: 1;
                font-size: 0.85rem;
                color: var(--text-primary);
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            `;

            const fileSize = document.createElement('span');
            fileSize.textContent = formatFileSize(file.size);
            fileSize.style.cssText = `
                font-size: 0.8rem;
                color: var(--text-secondary);
                margin-right: 8px;
            `;

            const removeBtn = document.createElement('button');
            removeBtn.innerHTML = '<i class="fas fa-times"></i>';
            removeBtn.style.cssText = `
                background: var(--cps-vermelho);
                color: white;
                border: none;
                border-radius: 4px;
                width: 24px;
                height: 24px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 0.8rem;
            `;

            removeBtn.addEventListener('click', function() {
                chatState.attachedFiles.splice(index, 1);
                updateAttachedFilesDisplay();
                showNotification(`Arquivo "${file.name}" removido`, 'info');
            });

            fileItem.appendChild(fileIcon);
            fileItem.appendChild(fileName);
            fileItem.appendChild(fileSize);
            fileItem.appendChild(removeBtn);
            filesList.appendChild(fileItem);
        });

        filesDisplay.appendChild(filesTitle);
        filesDisplay.appendChild(filesList);

        // Inserir antes do input de mensagem
        const messageInputArea = document.querySelector('.message-input-area');
        const inputContainer = messageInputArea.querySelector('.input-container');
        messageInputArea.insertBefore(filesDisplay, inputContainer);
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

    // Funções globais
    window.toggleEmojis = function() {
        const picker = document.getElementById('emojiPicker');
        picker.style.display = picker.style.display === 'block' ? 'none' : 'block';
    };

    window.addEmoji = function(emoji) {
        const input = document.getElementById('messageInput');
        input.value += emoji;
        input.focus();
    };

    window.attachFile = function() {
        fileInput.click();
    };

    window.showQuickOptions = function() {
        showNotification('Use os botões de ações rápidas na sidebar', 'info');
    };

    window.sendQuickMessage = function(type) {
        const messages = {
            'agendamento': 'Gostaria de agendar uma reunião com a diretoria.',
            'documento': 'Preciso solicitar um documento escolar.',
            'duvida': 'Tenho uma dúvida que gostaria de esclarecer.'
        };

        const input = document.getElementById('messageInput');
        input.value = messages[type] || 'Mensagem rápida';
        sendMessage();
    };

    window.toggleTheme = function() {
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.click();
        }
    };

    window.clearChat = function() {
        showConfirmModal('Tem certeza que deseja limpar todo o histórico do chat?', () => {
            chatState.messages = [...initialMessages];
            chatState.attachedFiles = [];
            renderMessages();
            updateAttachedFilesDisplay();
            showNotification('Histórico do chat limpo', 'success');
        });
    };

    window.exportChat = function() {
        showNotification('Exportando histórico do chat...', 'info');
        // Em implementação real, geraria um arquivo com o histórico
    };

    window.showConfirmModal = function(message, callback) {
        document.getElementById('confirmMessage').textContent = message;
        document.getElementById('confirmModal').style.display = 'block';
        window.confirmAction = callback;
    };

    window.confirmAction = function() {
        // Será sobrescrito quando showConfirmModal for chamado
    };

    window.closeModal = function() {
        document.getElementById('confirmModal').style.display = 'none';
    };

    // Inicializar quando a página carregar
    window.addEventListener('load', function() {
        // Mostrar mensagem de boas-vindas
        setTimeout(() => {
            showNotification('Bem-vindo ao Chat com a Diretoria! 👋', 'info');
        }, 1000);
    });
});