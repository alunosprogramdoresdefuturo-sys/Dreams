/**
 * DREAMS SMART CLOSET - ECOSSISTEMA JAVASCRIPT
 * Controla navegação, filtros, IA e Drag-and-Drop
 */

document.addEventListener('DOMContentLoaded', () => {
    // Inicializa todos os módulos do site
    initNavigation();
    initFilters();
    initDragAndDrop();
    initIAAssistant();
});

/* ==========================================================================
   1. NAVEGAÇÃO ENTRE PÁGINAS (HOME / CRIAR LOOK / BUSCAR ONLINE)
   ========================================================================== */
function initNavigation() {
    window.switchPage = function(pageId) {
        // 1. Esconde todas as seções de página
        const pages = document.querySelectorAll('.page-section');
        pages.forEach(page => {
            page.classList.remove('active');
        });

        // 2. Remove o estado ativo de todos os botões de navegação
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        // 3. Ativa a página solicitada
        const targetPage = document.getElementById(`page-${pageId}`);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        // 4. Mapeia e ativa o botão correto no Header
        navButtons.forEach(btn => {
            const clickAttr = btn.getAttribute('onclick');
            if (clickAttr && clickAttr.includes(`'${pageId}'`)) {
                btn.classList.add('active');
            }
        });

        // Executa scroll suave para o topo da página ao mudar de aba
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
}

/* ==========================================================================
   2. SELEÇÃO DE FILTROS DE ESTAÇÃO (PILLS)
   ========================================================================== */

function initFilters() {

    const pills = document.querySelectorAll('.pill-btn');

    pills.forEach(pill => {

        pill.addEventListener('click', function() {

            pills.forEach(btn => {

                btn.classList.remove(
                    'active-all',
                    'active-primavera',
                    'active-verao',
                    'active-outono',
                    'active-inverno'
                );

                btn.classList.add('pill-inactive');
            });

            this.classList.remove('pill-inactive');

            const texto = this.textContent.trim();

            if (texto === 'Todas as Estações') {
                this.classList.add('active-all');
            }

            if (texto === 'Primavera') {
                this.classList.add('active-primavera');
            }

            if (texto === 'Verão') {
                this.classList.add('active-verao');
            }

            if (texto === 'Outono') {
                this.classList.add('active-outono');
            }

            if (texto === 'Inverno') {
                this.classList.add('active-inverno');
            }
        });
    });
}
/* ==========================================================================
   3. SISTEMA DRAG AND DROP (PÁGINA CRIAR LOOK)
   ========================================================================== */
function initDragAndDrop() {
    const draggableCards = document.querySelectorAll('.draggable-item-card');
    const dropZone = document.querySelector('.drop-zone-dreams');

    if (!dropZone) return;

    // Torna as imagens explicitamente arrastáveis
    draggableCards.forEach(card => {
        card.setAttribute('draggable', 'true');

        card.addEventListener('dragstart', (e) => {
            card.classList.add('dragging');
            // Salva a URL da imagem que está sendo arrastada
            const imgSrc = card.querySelector('img').src;
            e.dataTransfer.setData('text/plain', imgSrc);
        });

        card.addEventListener('dragend', () => {
            card.classList.remove('dragging');
        });
    });

    // Controla o comportamento quando o item passa por cima da Dropzone
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault(); // Necessário para permitir o drop
        // Adiciona efeito visual roxo (isOver) listado no seu guia
        dropZone.style.borderColor = '#a21caf'; 
        dropZone.style.backgroundColor = '#faf5ff';
    });

    dropZone.addEventListener('dragleave', () => {
        // Reseta o estado visual ao sair da zona
        dropZone.style.borderColor = '#D1D5DB';
        dropZone.style.backgroundColor = 'FFFFFF';
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        
        // Reseta estilos da borda
        dropZone.style.borderColor = '#D1D5DB';
        dropZone.style.backgroundColor = '#FFFFFF';

        const imgSrc = e.dataTransfer.getData('text/plain');
        
        if (imgSrc) {
            // Remove o texto/ícone padrão de vazio se for a primeira peça
            const placeholderText = dropZone.querySelector('.drop-icon, p');
            if (placeholderText) {
                dropZone.innerHTML = '<div class="dropped-items-grid"></div>';
                dropZone.style.display = 'block';
            }

            // Cria o container do novo item na mesa de criação de looks
            const grid = dropZone.querySelector('.dropped-items-grid');
            if (!grid.style.display) {
                grid.style.display = 'grid';
                grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(100px, 1fr))';
                grid.style.gap = '16px';
            }

            const itemWrapper = document.createElement('div');
            itemWrapper.className = 'dropped-item';
            itemWrapper.style.position = 'relative';
            itemWrapper.style.aspectRatio = '3/4';
            itemWrapper.style.borderRadius = '8px';
            itemWrapper.style.overflow = 'hidden';
            itemWrapper.style.border = '1px solid #E5E7EB';

            itemWrapper.innerHTML = `
                <img src="${imgSrc}" style="width:100%; height:100%; object-fit:cover;">
                <button onclick="this.parentElement.remove()" style="position:absolute; top:4px; right:4px; background:#EF4444; color:white; border:none; border-radius:50%; width:24px; height:24px; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:12px;">
                    <i class="ph ph-x"></i>
                </button>
            `;

            grid.appendChild(itemWrapper);
        }
    });
}

/* ==========================================================================
   4. ASSISTENTE DE IA (EVENTOS DE CLIQUE)
   ========================================================================== */
function initIAAssistant() {
    const occasionButtons = document.querySelectorAll('.btn-occasion');
    
    occasionButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Efeito visual rápido de feedback (Tap scale simulado)
            this.style.transform = 'scale(0.95)';
            setTimeout(() => this.style.transform = 'scale(1)', 100);

            const ocasiao = this.innerText;
            console.log(`[Dreams IA]: Analisando closet para gerar look de ocasião: ${ocasiao}`);
            
            // Exemplo de alerta elegante integrado
            alert(`A Inteligência Artificial do Dreams está escaneando suas peças de ${ocasiao} para montar uma sugestão!`);
        });
    });
} 
console.log("SCRIPT CARREGADO");