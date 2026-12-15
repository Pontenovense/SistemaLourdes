// Sistema de Notificações
function showNotification(title, message, type = 'success', duration = 4000) {
    const container = document.getElementById('notificationContainer');
    
    // Criar elemento da notificação
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    // Definir ícones para cada tipo
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-times-circle',
        warning: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
    };
    
    notification.innerHTML = `
        <div class="notification-icon">
            <i class="${icons[type]}"></i>
        </div>
        <div class="notification-content">
            <div class="notification-title">${title}</div>
            <div class="notification-message">${message}</div>
        </div>
        <button class="notification-close" onclick="closeNotification(this)">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Adicionar ao container
    container.appendChild(notification);
    
    // Mostrar com animação
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto-remover após o tempo especificado
    setTimeout(() => {
        closeNotification(notification.querySelector('.notification-close'));
    }, duration);
}

function closeNotification(button) {
    const notification = button.closest('.notification');
    notification.classList.remove('show');
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Dados iniciais
let produtos = [
    { id: 1, nome: "Salgado Mix", nomeAbreviado: "salg mix", preco: 1.00, descricao: "Salgado frito - valor por unidade", categoria: "Salgados", tipoSalgado: null },
    { id: 2, nome: "Doce Mix", nomeAbreviado: "doce mix", preco: 1.70, descricao: "Doce - valor por unidade", categoria: "Doces", tipoSalgado: null },
    { id: 3, nome: "Coxinha", nomeAbreviado: "Coxinha", preco: 1.00, descricao: "Salgado frito - valor por unidade", categoria: "Salgados", tipoSalgado: "frito_promocional" },
    { id: 4, nome: "Risoles de carne", nomeAbreviado: "Risoles carne", preco: 1.00, descricao: "Salgado frito - valor por unidade", categoria: "Salgados", tipoSalgado: "frito_promocional" },
    { id: 5, nome: "Risoles de palmito", nomeAbreviado: "Risoles palmito", preco: 1.20, descricao: "Salgado frito - valor por unidade", categoria: "Salgados", tipoSalgado: "frito_promocional_count" },
    { id: 6, nome: "Kibe", nomeAbreviado: "Kibe", preco: 1.00, descricao: "Salgado frito - valor por unidade", categoria: "Salgados", tipoSalgado: "frito_promocional" },
    { id: 7, nome: "Bolinha de queijo", nomeAbreviado: "B.queijo", preco: 1.00, descricao: "Salgado frito - valor por unidade", categoria: "Salgados", tipoSalgado:"frito_promocional" },
    { id: 8, nome: "Croquete de presunto e queijo", nomeAbreviado: "Balão", preco: 1.00, descricao: "Salgado frito - valor por unidade", categoria: "Salgados", tipoSalgado: "frito_promocional" },
    { id: 49, nome: "Croquete de cheddar e bacon", nomeAbreviado: "Croq. cheddar e bacon", preco: 1.00, descricao: "Salgado frito - valor por unidade", categoria: "Salgados", tipoSalgado: "frito_promocional" },
    { id: 9, nome: "Enroladinho de vina", nomeAbreviado: "Enroladinho vina", preco: 0.90, descricao: "Salgado frito - valor por unidade", categoria: "Salgados", tipoSalgado: "frito_promocional" },
    { id: 10, nome: "Pastel de carne", nomeAbreviado: "Pastel carne", preco: 1.20, descricao: "Salgado frito - valor por unidade", categoria: "Salgados", tipoSalgado: "frito_normal" },
    { id: 11, nome: "Pastel de queijo", nomeAbreviado: "Pastel queijo", preco: 1.20, descricao: "Salgado frito - valor por unidade", categoria: "Salgados", tipoSalgado: "frito_normal" },
    { id: 12, nome: "Bolinho de aipim c/ carne seca", nomeAbreviado: "B. aipim", preco: 1.20, descricao: "Salgado frito - valor por unidade", categoria: "Salgados", tipoSalgado:"frito_normal" },
    { id: 13, nome: "Mini churros de doce de leite", nomeAbreviado:"Churros frito", preco : 1.20, descricao:"Salgado frito - valor por unidade" , categoria:"Salgados" , tipoSalgado:"frito_normal"},
    { id: 14 ,nome: 'Doguinho assado',nomeAbreviado:'Doguinho',preco : 1.40,descricao:'Salgado assado - valor por unidade',categoria:'Salgados',tipoSalgado:'assado'},
    { id: 15 ,nome: 'Esfiha de carne',nomeAbreviado:'Esfiha carne',preco : 1.40,descricao:'Salgado assado - valor por unidade',categoria:'Salgados',tipoSalgado:'assado'},
    { id: 16 ,nome: 'Esfiha de frango',nomeAbreviado:'Esfiha frango',preco : 1.40,descricao:'Salgado assado - valor por unidade',categoria:'Salgados',tipoSalgado:'assado'},
    { id: 17 ,nome: 'Folhado de frango',nomeAbreviado:'Folh. frango',preco : 1.40,descricao:'Salgado assado - valor por unidade',categoria:'Salgados',tipoSalgado:'assado'},
    { id: 18, nome: "Folhado de palmito", nomeAbreviado: "Folh. palmito", preco: 1.40, descricao: "Salgado assado - valor por unidade", categoria: "Salgados", tipoSalgado: "assado" },
    { id: 19, nome: "Brigadeiro", nomeAbreviado: "Brigadeiro", preco: 1.60, descricao: "Doce - valor por unidade", categoria: "Doces", tipoSalgado: null },
    { id: 20, nome: "Cajuzinho", nomeAbreviado: "Caju", preco: 1.60, descricao: "Doce - valor por unidade", categoria: "Doces", tipoSalgado: null },
    { id: 21, nome: "Brigadeiro Branco", nomeAbreviado: "Brig. Branco", preco: 1.60, descricao: "Doce - valor por unidade", categoria: "Doces", tipoSalgado: null },
    { id: 22, nome: "Beijinho", nomeAbreviado: "Beijinho", preco: 1.60, descricao: "Doce - valor por unidade", categoria: "Doces", tipoSalgado: null },
    { id: 23, nome: "Dois Amores", nomeAbreviado: "2 Amores", preco: 1.60, descricao:"Doce - valor por unidade" , categoria:"Doces" , tipoSalgado:null},
    { id: 24 ,nome: 'Amendoim',nomeAbreviado:'Amendoim',preco : 1.60,descricao:'Doce - valor por unidade',categoria:'Doces',tipoSalgado:null},
    { id: 25 ,nome: 'Bicho de pé',nomeAbreviado:'Bicho pé',preco : 1.60,descricao:'Doce - valor por unidade',categoria:'Doces',tipoSalgado:null},
    { id: 26 ,nome: 'Brigadeiro de Churros',nomeAbreviado:'Brig. Churros',preco : 1.70,descricao:'Doce - valor por unidade',categoria:'Doces',tipoSalgado:null},
    { id: 27 ,nome: 'Olho de Sogra',nomeAbreviado:'Olho Sogra',preco : 1.70,descricao:'Doce - valor por unidade',categoria:'Doces',tipoSalgado:null},
    { id: 28, nome: "Leite ninho com nutella", nomeAbreviado: "ninho nutella", preco: 1.80, descricao: "Doce - valor por unidade", categoria: "Doces", tipoSalgado: null },
    { id: 29, nome: "Surpresa de Uva", nomeAbreviado: "Surp. Uva", preco: 1.80, descricao: "Doce - valor por unidade", categoria: "Doces", tipoSalgado: null },
    { id: 30, nome: "Mini donuts", nomeAbreviado: "Mini donuts", preco: 2.50, descricao: "Doce - valor por unidade", categoria: "Doces", tipoSalgado: null },
    { id: 31, nome: "Mini brownie", nomeAbreviado: "Mini brownie", preco: 3.00, descricao: "Doce - valor por unidade", categoria: "Doces", tipoSalgado: null },
    { id: 32, nome: "Oreo surprise", nomeAbreviado: "Oreo surprise", preco: 3.00, descricao: "Doce - valor por unidade", categoria: "Doces", tipoSalgado: null },
    { id: 33 ,nome: 'Ouriço de coco queimado',nomeAbreviado:'Ouriço',preco : 2.00,descricao:'Doce - valor por unidade',categoria:'Doces',tipoSalgado:null},
    { id: 34 ,nome: 'Bombom Cereja',nomeAbreviado:'Bomb. Cereja',preco : 3.00,descricao:'Doce - valor por unidade',categoria:'Doces',tipoSalgado:null},
    { id: 35 ,nome: 'Bombom Uva',nomeAbreviado:'Bomb. Uva',preco : 3.00,descricao:'Doce - valor por unidade',categoria:'Doces',tipoSalgado:null},
    { id: 36 ,nome: 'Bombom de Morango',nomeAbreviado:'Bomb. Morango',preco : 4.00,descricao:'Doce - valor por unidade',categoria:'Doces',tipoSalgado:null},
    { id: 37 ,nome: 'Brigadeiro Ferreiro',nomeAbreviado:'Ferreiro',preco : 2.10,descricao:'Doce - valor por unidade',categoria:'Doces',tipoSalgado:null},
    { id: 38, nome: "Caixa Doce Mix 42un", nomeAbreviado: "Cx Doce Mix 42un", preco: 70.00, descricao: "Caixa de doces - valor por caixa", categoria: "Doces", tipoSalgado: null },
    { id: 39, nome: "Caixa Doce Mix 100un", nomeAbreviado: "Cx Doce Mix 100un", preco: 170.00, descricao: "Caixa de doces - valor por caixa", categoria: "Doces", tipoSalgado: null },
    { id: 40, nome: "Bolo", nomeAbreviado: "Bolo", preco: 90.00, descricao: "Bolos", categoria: "Doces", tipoSalgado: null },
    { id: 41, nome: "Nega Maluca", nomeAbreviado: "Nega Maluca", preco: 40.00, descricao: "Bolos", categoria: "Doces", tipoSalgado: null },
    { id: 42, nome: "Bolo Cenoura", nomeAbreviado: "Bolo Cenoura", preco: 40.00, descricao: "Bolos", categoria: "Doces", tipoSalgado: null },
    { id: 43 ,nome: 'Morango do Amor',nomeAbreviado:'Morango Amor',preco : 10.00,descricao:'Morango do Amor❤️',categoria:'Doces',tipoSalgado:null},
    { id: 44 ,nome: 'Bandeja Morango do Amor',nomeAbreviado:'Bandeja Morango Amor',preco : 25.00,descricao:'5un Morango do Amor❤️',categoria:'Doces',tipoSalgado:null},
    { id: 45 ,nome: 'Bolo de Pote',nomeAbreviado:'Bolo Pote',preco : 15.00,descricao:'Bolo de Pote',categoria:'Doces',tipoSalgado:null},
    { id: 46 ,nome: 'Copo da Felicidade',nomeAbreviado:'Copo Felicidade',preco : 15.00,descricao:'Copo da Felicidade',categoria:'Doces',tipoSalgado:null},
    { id: 47 ,nome: 'Brownie',nomeAbreviado:'Brownie',preco : 10.00,descricao:'Brownie',categoria:'Doces',tipoSalgado:null},
    { id: 48, nome: "DIVERSOS", nomeAbreviado: "DIVERSOS", preco: 0.00, descricao: "Produto personalizado - nome e preço definidos no pedido", categoria: "Diversos", tipoSalgado: null }
];

let pedidos = [];
let proximoNumeroPedido = 1;
let produtosCalculadora = [];
let produtosPedido = [];
let filtroCategoria = 'todos';
let valorPedidoEditadoManualmente = false;
let pedidoVisualizadoId = null;
let pedidoEditandoId = null;
let termoPesquisaPedidos = '';

function clonarProdutos(lista) {
    return JSON.parse(JSON.stringify(Array.isArray(lista) ? lista : []));
}

function clonarPedido(pedido) {
    return JSON.parse(JSON.stringify(pedido));
}

// Sistema de Undo (CTRL+Z)
let undoStack = [];
const UNDO_LIMIT = 30;

function registrarUndo(type, data) {
    undoStack.push({ type, data, timestamp: Date.now() });
    if (undoStack.length > UNDO_LIMIT) {
        undoStack.shift();
    }
    atualizarIndicadorUndo();
}

function executarUndo() {
    if (undoStack.length === 0) {
        showNotification('Nada para desfazer', 'A pilha de ações está vazia.', 'info');
        return;
    }

    const acao = undoStack.pop();

    switch (acao.type) {
        case 'excluirProduto': {
            const { produto } = acao.data;
            produtos.push(produto);
            atualizarListaProdutos();
            atualizarSelectProdutos();
            showNotification('Desfeito!', `Produto "${produto.nome}" restaurado ao catálogo.`, 'success');
            break;
        }
        case 'cancelarPedido': {
            const { pedido } = acao.data;
            pedidos.push(pedido);
            salvarEstadoContabilidade();
            atualizarListaPedidos();
            if (contagemAtiva) atualizarAbaProducao();
            showNotification('Desfeito!', `Pedido de "${pedido.cliente}" restaurado.`, 'success');
            break;
        }
        case 'editarPedido': {
            const { pedidoAnterior } = acao.data;
            const idx = pedidos.findIndex(p => p.id === pedidoAnterior.id);
            if (idx !== -1) {
                pedidos[idx] = clonarPedido(pedidoAnterior);
            } else {
                pedidos.push(clonarPedido(pedidoAnterior));
            }
            salvarEstadoContabilidade();
            atualizarListaPedidos();
            if (contagemAtiva) atualizarAbaProducao();
            showNotification('Desfeito!', `Alterações no pedido de "${pedidoAnterior.cliente}" foram revertidas.`, 'success');
            break;
        }
        case 'removerProdutoPedido': {
            const { produto, index } = acao.data;
            produtosPedido.splice(index, 0, produto);
            recalcularPrecosPedido();
            atualizarListaProdutosPedido();
            atualizarPreviewProdutos();
            atualizarPreview();
            showNotification('Desfeito!', `"${produto.nome}" restaurado ao pedido.`, 'success');
            break;
        }
        case 'removerProdutoCalculadora': {
            const { produto, index } = acao.data;
            produtosCalculadora.splice(index, 0, produto);
            recalcularPrecosCalculadora();
            atualizarListaCalculadora();
            showNotification('Desfeito!', `"${produto.nome}" restaurado à calculadora.`, 'success');
            break;
        }
        case 'limparCalculadora': {
            const { produtos: produtosAntigos } = acao.data;
            produtosCalculadora = [...produtosAntigos];
            recalcularPrecosCalculadora();
            atualizarListaCalculadora();
            showNotification('Desfeito!', 'Todos os produtos restaurados à calculadora.', 'success');
            break;
        }
        case 'limparTudoPedido': {
            const s = acao.data;
            document.getElementById('clientePedido').value = s.cliente;
            document.getElementById('horarioPedido').value = s.horario;
            document.getElementById('valorPedido').value = s.valor;
            valorPedidoEditadoManualmente = s.valorEditadoManualmente;
            document.getElementById('depositoPedido').value = s.deposito;
            document.getElementById('observacoesPedido').value = s.observacoes;
            document.getElementById('pedidoPago').checked = s.pago;
            document.getElementById('produtoPedido').value = s.produtoPedido;
            document.getElementById('quantidadePedido').value = s.quantidadePedido;
            document.getElementById('descricaoBolo').value = s.descricaoBolo;
            document.getElementById('nomeDiversos').value = s.nomeDiversos;
            document.getElementById('precoDiversos').value = s.precoDiversos;
            const boloContainer = document.getElementById('descricaoBoloContainer');
            const diversosContainer = document.getElementById('diversosContainer');
            if (s.descricaoBoloContainerHidden) boloContainer.classList.add('hidden');
            else boloContainer.classList.remove('hidden');
            if (s.diversosContainerHidden) diversosContainer.classList.add('hidden');
            else diversosContainer.classList.remove('hidden');
            document.getElementById('labelQuantidadePedido').textContent = s.labelQuantidadePedido;
            produtosPedido = clonarProdutos(s.produtosPedidoSnapshot);
            pedidoEditandoId = s.pedidoEditandoId !== undefined ? s.pedidoEditandoId : null;
            atualizarListaProdutosPedido();
            atualizarPreviewProdutos();
            atualizarPreview();
            atualizarModoEdicaoUI();
            atualizarListaPedidos();
            showNotification('Desfeito!', 'Todas as informações do pedido foram restauradas.', 'success');
            break;
        }
    }

    atualizarIndicadorUndo();
}

function atualizarIndicadorUndo() {
    const indicador = document.getElementById('undoIndicator');
    if (!indicador) return;
    if (undoStack.length > 0) {
        indicador.classList.remove('hidden');
        indicador.textContent = `↩ ${undoStack.length}`;
        indicador.title = `${undoStack.length} ação(ões) podem ser desfeitas — CTRL+Z`;
    } else {
        indicador.classList.add('hidden');
    }
}

// Listener global de CTRL+Z
document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault();
        executarUndo();
    }
});

// Atalhos rápidos por teclas de função (F1 Imprimir, F2 Copiar, F3 Limpar) — funcionam mesmo com foco em campos de texto
window.addEventListener('keydown', function(e) {
    if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
    if (document.querySelector('#confirmationModal.show')) return;

    const tecla = (e.key || '').toUpperCase();
    if (tecla !== 'F1' && tecla !== 'F2' && tecla !== 'F3') return;

    const emPedidos = Boolean(document.getElementById('contentPedidos')?.classList.contains('active'));
    const emProducao = Boolean(document.getElementById('contentProducao')?.classList.contains('active'));

    if (tecla === 'F1') {
        if (emPedidos) {
            e.preventDefault();
            document.getElementById('btnImprimirComanda')?.click();
        } else if (emProducao) {
            e.preventDefault();
            document.getElementById('btnImprimirRelatorio')?.click();
        }
    } else if (tecla === 'F2') {
        if (emPedidos) {
            e.preventDefault();
            document.getElementById('btnCopiarComanda')?.click();
        } else if (emProducao) {
            e.preventDefault();
            document.getElementById('btnCopiarRelatorio')?.click();
        }
    } else if (tecla === 'F3') {
        if (emPedidos) {
            e.preventDefault();
            document.getElementById('limparPedido')?.click();
        }
    }
}, true);

// Variáveis de controle da contagem de produção
let contagemAtiva = false;
let inicioContagemTimestamp = null;

const STORAGE_KEYS = {
    pedidos: 'lourdes_pedidos',
    proximoNumeroPedido: 'lourdes_proximoNumeroPedido',
    contagemProducao: 'lourdes_contagemProducao'
};

function salvarEstadoContabilidade() {
    try {
        localStorage.setItem(STORAGE_KEYS.pedidos, JSON.stringify(pedidos));
        localStorage.setItem(STORAGE_KEYS.proximoNumeroPedido, String(proximoNumeroPedido));
        localStorage.setItem(STORAGE_KEYS.contagemProducao, JSON.stringify({
            ativa: contagemAtiva,
            inicioTimestamp: inicioContagemTimestamp
        }));
    } catch (err) {
        console.error('Erro ao salvar estado no localStorage:', err);
    }
}

function carregarEstadoContabilidade() {
    try {
        const pedidosSalvos = localStorage.getItem(STORAGE_KEYS.pedidos);
        if (pedidosSalvos) {
            const parsed = JSON.parse(pedidosSalvos);
            if (Array.isArray(parsed)) {
                pedidos = parsed;
            }
        }

        const proxNumSalvo = localStorage.getItem(STORAGE_KEYS.proximoNumeroPedido);
        if (proxNumSalvo !== null) {
            const num = parseInt(proxNumSalvo, 10);
            if (!isNaN(num) && num >= 1) {
                proximoNumeroPedido = num;
            }
        } else if (pedidos.length > 0) {
            proximoNumeroPedido = Math.max(...pedidos.map(p => p.numero || 0)) + 1;
        }

        const contagemSalva = localStorage.getItem(STORAGE_KEYS.contagemProducao);
        if (contagemSalva) {
            const parsedContagem = JSON.parse(contagemSalva);
            contagemAtiva = Boolean(parsedContagem && parsedContagem.ativa && parsedContagem.inicioTimestamp);
            inicioContagemTimestamp = contagemAtiva ? parsedContagem.inicioTimestamp : null;
        }
    } catch (err) {
        console.error('Erro ao carregar estado do localStorage:', err);
    }
}

// Dados dos Kits Festas (preços normais)
const kitsFestas = {
    10: { pessoas: 10, preco: 300.00, bolo: '1,5kg', salgados: 100, doces: 42, caixasDoces: 1 },
    15: { pessoas: 15, preco: 460.00, bolo: '2kg', salgados: 150, doces: 84, caixasDoces: 2 },
    20: { pessoas: 20, preco: 620.00, bolo: '2,5kg', salgados: 200, doces: 126, caixasDoces: 3 },
    30: { pessoas: 30, preco: 830.00, bolo: '3kg', salgados: 300, doces: 168, caixasDoces: 4 },
    40: { pessoas: 40, preco: 1090.00, bolo: '4kg', salgados: 400, doces: 210, caixasDoces: 5 },
    50: { pessoas: 50, preco: 1340.00, bolo: '5kg', salgados: 500, doces: 252, caixasDoces: 6 }
};

// Dados dos Kits Festas com bolo de MORANGO (preços especiais)
const kitsFestasMorango = {
    10: { pessoas: 10, preco: 310.00, bolo: '1,5kg', salgados: 100, doces: 42, caixasDoces: 1 },
    15: { pessoas: 15, preco: 480.00, bolo: '2kg', salgados: 150, doces: 84, caixasDoces: 2 },
    20: { pessoas: 20, preco: 650.00, bolo: '2,5kg', salgados: 200, doces: 126, caixasDoces: 3 },
    30: { pessoas: 30, preco: 860.00, bolo: '3kg', salgados: 300, doces: 168, caixasDoces: 4 },
    40: { pessoas: 40, preco: 1130.00, bolo: '4kg', salgados: 400, doces: 210, caixasDoces: 5 },
    50: { pessoas: 50, preco: 1390.00, bolo: '5kg', salgados: 500, doces: 252, caixasDoces: 6 }
};

// Função para verificar se o sabor do bolo contém morango
function isSaborMorango(sabor) {
    if (!sabor) return false;
    return sabor.toLowerCase().includes('morango');
}

// Função para obter o objeto de kit correto baseado no sabor
function getKitPorSabor(tamanho, sabor) {
    if (isSaborMorango(sabor)) {
        return kitsFestasMorango[tamanho] || kitsFestas[tamanho];
    }
    return kitsFestas[tamanho];
}

// Sabores de bolo disponíveis
const saboresBolo = [
    'Dois amores',
    'Dois amores c/morango',
    'Brigadeiro',
    'Brigadeiro c/ morango',
    'Morango c/ nata e suspiro',
    'Morango c/ cocada',
    'Morango c/ 4 leites',
    'Abacaxi c/ coco',
    'Abacaxi c/ 4 Leites',
    'Abacaxi c/ leite ninho',
    'Salada de frutas com nata',
    'Prestígio'
];

// Salgados disponíveis para escolha
const salgadosDisponiveis = [
    'Coxinha',
    'Risoles de carne',
    'Kibe',
    'Bolinha de queijo',
    'Croquete de presunto e queijo',
    'Croquete de cheddar e bacon',
    'Enroladinho de Vina'
];

// Estado atual do kit sendo configurado
let kitAtual = {
    tamanho: null,
    sabor: '',
    tipoSalgados: '',
    salgadosEscolhidos: [],
    quantidadesCustom: {}
};

function calcularPrecoSalgadoFrito(listaProdutos) {
    // Contar total de salgados fritos (incluindo risoles de palmito para contagem)
    const totalSalgadosFritos = listaProdutos
        .filter(item => {
            const produto = produtos.find(p => p.id === item.id);
            return produto && (produto.tipoSalgado === 'frito_promocional' || produto.tipoSalgado === 'frito_normal' || produto.tipoSalgado === 'frito_promocional_count');
        })
        .reduce((total, item) => total + item.quantidade, 0);

    // Sempre retornar preço fixo de 1.00 (desconto removido)
    return 1.00;
}

// Função para recalcular preços na calculadora
function recalcularPrecosCalculadora() {
    const precoSalgadoFrito = calcularPrecoSalgadoFrito(produtosCalculadora);
    
    produtosCalculadora.forEach(item => {
        const produto = produtos.find(p => p.id === item.id);
        if (produto && produto.tipoSalgado === 'frito_promocional') {
            item.preco = precoSalgadoFrito;
            item.total = item.quantidade * precoSalgadoFrito;
        }
    });
    
    atualizarListaCalculadora();
}

// Função para recalcular preços no pedido
function recalcularPrecosPedido() {
    const precoSalgadoFrito = calcularPrecoSalgadoFrito(produtosPedido);
    
    console.log('Recalculando preços - Salgado frito:', precoSalgadoFrito);
    
    produtosPedido.forEach(item => {
        // Skip kits (fixed price)
        if (item.isKit) return;
        
        const produto = produtos.find(p => p.id === item.id);
        if (produto && produto.tipoSalgado === 'frito_promocional') {
            item.preco = precoSalgadoFrito;
            item.total = item.quantidade * precoSalgadoFrito;
        }
    });
    
    atualizarListaProdutosPedido();
}

// Variável global para controlar o modo da comanda
let isComandaPrintMode = false;

// ===== FUNÇÕES DOS KITS FESTAS =====

// Função para calcular distribuição de salgados
function calcularDistribuicaoSalgados(totalSalgados, tiposSalgados) {
    if (!tiposSalgados || tiposSalgados.length === 0) {
        return [];
    }

    const numTypes = tiposSalgados.length;
    const baseQuantity = Math.floor(totalSalgados / numTypes);
    const remainder = totalSalgados % numTypes;

    // Distribuir quantidades de forma balanceada
    return tiposSalgados.map((tipo, index) => ({
        tipo: tipo,
        quantidade: baseQuantity + (index < remainder ? 1 : 0)
    }));
}

// Dom Ready
document.addEventListener('DOMContentLoaded', function() {
    // Dark Mode Toggle
    const toggleDarkMode = document.getElementById('toggleDarkMode');
    if (toggleDarkMode) {
        // Restaurar modo salvo
        const isDark = localStorage.getItem('darkMode') === 'true';
        if (isDark) {
            document.body.classList.add('dark-mode');
            updateToggleIcon(true);
        }

        toggleDarkMode.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const dark = document.body.classList.contains('dark-mode');
            localStorage.setItem('darkMode', dark);
            updateToggleIcon(dark);
        });
    }

    function updateToggleIcon(isDark) {
        const icon = toggleDarkMode.querySelector('i');
        if (isDark) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }

    // Tabs
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('border-pink-600', 'text-pink-600', 'bg-pink-50'));
            tabs.forEach(t => t.classList.add('text-gray-500'));
            this.classList.add('border-pink-600', 'text-pink-600', 'bg-pink-50');
            this.classList.remove('text-gray-500');

            const contents = document.querySelectorAll('.tab-content');
            contents.forEach(c => c.classList.remove('active'));
            const contentId = this.id.replace('tab', 'content');
            document.getElementById(contentId).classList.add('active');
        });
    });

    // Toggle entre modos de visualização da comanda
    const toggleCopyMode = document.getElementById('toggleCopyMode');
    const togglePrintMode = document.getElementById('togglePrintMode');
    const previewNotinha = document.getElementById('previewNotinha');
    const comandaHeader = document.getElementById('comandaHeader');
    const valorTotalPrint = document.getElementById('valorTotalPrint');
    const previewTotal = document.getElementById('previewTotal');
    const previewTotalPrint = document.getElementById('previewTotalPrint');
    const previewCliente = document.getElementById('previewCliente');

    // Função para alternar para modo copiar imagem
    function ativarModoCopiarImagem() {
        // Atualizar botões
        toggleCopyMode.classList.add('bg-white', 'text-pink-600', 'shadow-sm');
        toggleCopyMode.classList.remove('text-gray-500');
        togglePrintMode.classList.remove('bg-white', 'text-pink-600', 'shadow-sm');
        togglePrintMode.classList.add('text-gray-500');

        // Remover classe de modo impressão
        previewNotinha.classList.remove('print-mode');
        
        // Mostrar header da confeitaria
        comandaHeader.style.display = 'block';
        
        // Esconder seção de valor total do modo impressão
        valorTotalPrint.style.display = 'none';
        
        // Mostrar valor total no local original
        previewTotal.parentElement.style.display = 'flex';
        
        // Mostrar header "ITENS PARA PRODUZIR"
        const itensHeader = document.querySelector('#previewItens').previousElementSibling;
        if (itensHeader && itensHeader.tagName === 'H4') {
            itensHeader.style.display = 'block';
        }
    }

    // Função para alternar para modo impressão
    function ativarModoImpressao() {
        // Atualizar botões
        togglePrintMode.classList.add('bg-white', 'text-pink-600', 'shadow-sm');
        togglePrintMode.classList.remove('text-gray-500');
        toggleCopyMode.classList.remove('bg-white', 'text-pink-600', 'shadow-sm');
        toggleCopyMode.classList.add('text-gray-500');

        // Adicionar classe de modo impressão
        previewNotinha.classList.add('print-mode');
        
        // Esconder header da confeitaria
        comandaHeader.style.display = 'none';
        
        // Esconder valor total do local original
        previewTotal.parentElement.style.display = 'none';
        
        // Mostrar seção de valor total do modo impressão
        valorTotalPrint.style.display = 'block';
        
        // Sincronizar valor total
        previewTotalPrint.textContent = previewTotal.textContent;
        
        // Esconder header "ITENS PARA PRODUZIR"
        const itensHeader = document.querySelector('#previewItens').previousElementSibling;
        if (itensHeader && itensHeader.tagName === 'H4') {
            itensHeader.style.display = 'none';
        }
    }

    // Event listeners para os botões de toggle
    toggleCopyMode.addEventListener('click', function() {
        ativarModoCopiarImagem();
        // Atualizar nomes dos produtos na preview quando mudar de modo
        atualizarPreviewProdutos();
    });
    togglePrintMode.addEventListener('click', function() {
        ativarModoImpressao();
        // Atualizar nomes dos produtos na preview quando mudar de modo
        atualizarPreviewProdutos();
    });

    // Inicializar no modo impressão
    ativarModoImpressao();

    // Formulário de Produto (somente se existir na página)
    const formProduto = document.getElementById('formProduto');
    if (formProduto) {
        formProduto.addEventListener('submit', function(e) {
            e.preventDefault();
            const novoProduto = {
                id: produtos.length > 0 ? Math.max(...produtos.map(p => p.id)) + 1 : 1,
                nome: document.getElementById('nomeProduto').value,
                preco: parseFloat(document.getElementById('precoProduto').value),
                descricao: document.getElementById('descricaoProduto').value
            };
            produtos.push(novoProduto);
            atualizarListaProdutos();
            atualizarSelectProdutos();
            this.reset();
            showNotification('Produto Cadastrado!', `${novoProduto.nome} foi adicionado com sucesso ao catálogo.`, 'success');
        });
    }

    // Formulário de Pedido
    document.getElementById('formPedido').addEventListener('submit', function(e) {
        e.preventDefault();

        if (produtosPedido.length === 0) {
            showNotification('Erro!', 'Adicione pelo menos um produto ao pedido.', 'error');
            return;
        }

        const totalCalculado = produtosPedido.reduce((sum, item) => sum + item.total, 0);
        const deposito = parseFloat(document.getElementById('depositoPedido').value) || 0;
        // Usar valor do campo valorPedido se foi editado manualmente, senão usar o calculado
        let valorFinal;
        if (valorPedidoEditadoManualmente && document.getElementById('valorPedido').value) {
            valorFinal = parseFloat(document.getElementById('valorPedido').value) || 0;
        } else {
            valorFinal = totalCalculado - deposito;
        }
        const descricaoGerada = produtosPedido.map(item =>
            `${item.quantidade}x ${item.nome} - ${formatarMoeda(item.preco)} = ${formatarMoeda(item.total)}`
        ).join('\n');

        // Snapshot completo ANTES de registrar + limpar, para suportar undo
        const snapshotSubmit = {
            cliente: document.getElementById('clientePedido').value,
            horario: document.getElementById('horarioPedido').value,
            valor: document.getElementById('valorPedido').value,
            valorEditadoManualmente: valorPedidoEditadoManualmente,
            deposito: document.getElementById('depositoPedido').value,
            observacoes: document.getElementById('observacoesPedido').value,
            pago: document.getElementById('pedidoPago').checked,
            produtoPedido: document.getElementById('produtoPedido').value,
            quantidadePedido: document.getElementById('quantidadePedido').value,
            descricaoBolo: document.getElementById('descricaoBolo').value,
            nomeDiversos: document.getElementById('nomeDiversos').value,
            precoDiversos: document.getElementById('precoDiversos').value,
            descricaoBoloContainerHidden: document.getElementById('descricaoBoloContainer').classList.contains('hidden'),
            diversosContainerHidden: document.getElementById('diversosContainer').classList.contains('hidden'),
            labelQuantidadePedido: document.getElementById('labelQuantidadePedido').textContent,
            pedidoEditandoId: pedidoEditandoId,
            produtosPedidoSnapshot: clonarProdutos(produtosPedido)
        };

        if (pedidoEditandoId !== null) {
            const idx = pedidos.findIndex(p => p.id === pedidoEditandoId);
            if (idx !== -1) {
                const pedidoAnterior = clonarPedido(pedidos[idx]);
                registrarUndo('editarPedido', { pedidoAnterior });

                pedidos[idx] = {
                    ...pedidos[idx],
                    cliente: document.getElementById('clientePedido').value,
                    horario: document.getElementById('horarioPedido').value,
                    valor: valorFinal,
                    deposito: deposito,
                    pago: document.getElementById('pedidoPago').checked,
                    produtos: clonarProdutos(produtosPedido),
                    descricao: descricaoGerada,
                    observacoes: document.getElementById('observacoesPedido').value
                };

                const nomeClienteAtualizado = pedidos[idx].cliente;
                salvarEstadoContabilidade();
                if (contagemAtiva) atualizarAbaProducao();
                resetarFormularioPedido();

                showNotification('Pedido Atualizado!', `Pedido de ${nomeClienteAtualizado} foi atualizado com sucesso.`, 'success');
                return;
            }
        }

        registrarUndo('limparTudoPedido', snapshotSubmit);

        const novoPedido = {
            id: pedidos.length > 0 ? Math.max(...pedidos.map(p => p.id)) + 1 : 1,
            numero: proximoNumeroPedido++,
            cliente: document.getElementById('clientePedido').value,
            horario: document.getElementById('horarioPedido').value,
            valor: valorFinal,
            deposito: deposito,
            pago: document.getElementById('pedidoPago').checked,
            produtos: clonarProdutos(produtosPedido),
            descricao: descricaoGerada,
            observacoes: document.getElementById('observacoesPedido').value,
            dataCriacao: new Date().toISOString()
        };

        pedidos.push(novoPedido);
        salvarEstadoContabilidade();
        if (contagemAtiva) atualizarAbaProducao();

        const nomeClienteNovo = novoPedido.cliente;
        resetarFormularioPedido();

        showNotification('Pedido Finalizado!', `Pedido de ${nomeClienteNovo} foi registrado com sucesso.`, 'success');

    });

document.getElementById('produtoPedido').addEventListener('change', function() {
    const produtoId = parseInt(this.value);
    const descricaoBoloContainer = document.getElementById('descricaoBoloContainer');
    const diversosContainer = document.getElementById('diversosContainer');
    const labelQuantidadePedido = document.getElementById('labelQuantidadePedido');

    if (produtoId) {
        const produto = produtos.find(p => p.id === produtoId);

        // Esconder todos os containers primeiro
        descricaoBoloContainer.classList.add('hidden');
        diversosContainer.classList.add('hidden');

        if (produto && produto.nome.toLowerCase() === 'bolo') {
            descricaoBoloContainer.classList.remove('hidden');
            labelQuantidadePedido.textContent = 'KG';
        } else if (produto && produto.nome === 'DIVERSOS') {
            diversosContainer.classList.remove('hidden');
            labelQuantidadePedido.textContent = 'Quantidade';
            // Limpar campos do produto diversos
            document.getElementById('nomeDiversos').value = '';
            document.getElementById('precoDiversos').value = '';
        } else {
            labelQuantidadePedido.textContent = 'Quantidade';
        }

        document.getElementById('precoUnitarioPedido').textContent = formatarMoeda(produto.preco);
        const quantidadeInput = document.getElementById('quantidadePedido');
        if (quantidadeInput.value === '0') {
            quantidadeInput.value = '';
        }
        calcularTotalItemPedido();
        quantidadeInput.focus();
        quantidadeInput.select();
    } else {
        descricaoBoloContainer.classList.add('hidden');
        diversosContainer.classList.add('hidden');
        labelQuantidadePedido.textContent = 'Quantidade';
        document.getElementById('precoUnitarioPedido').textContent = formatarMoeda(0);
        document.getElementById('totalItemPedido').textContent = formatarMoeda(0);
    }
});

// Event listeners para campos do produto DIVERSOS
document.getElementById('precoDiversos').addEventListener('input', function() {
    const produtoId = parseInt(document.getElementById('produtoPedido').value);
    const produto = produtos.find(p => p.id === produtoId);
    
    if (produto && produto.nome === 'DIVERSOS') {
        const precoPersonalizado = parseFloat(this.value) || 0;
        document.getElementById('precoUnitarioPedido').textContent = formatarMoeda(precoPersonalizado);
        calcularTotalItemPedidoDiversos();
    }
});

document.getElementById('quantidadePedido').addEventListener('input', function() {
    const produtoId = parseInt(document.getElementById('produtoPedido').value);
    const produto = produtos.find(p => p.id === produtoId);
    
    if (produto && produto.nome === 'DIVERSOS') {
        calcularTotalItemPedidoDiversos();
    } else {
        calcularTotalItemPedido();
    }
});

function calcularTotalItemPedidoDiversos() {
    const quantidade = parseFloat(document.getElementById('quantidadePedido').value);
    const precoPersonalizado = parseFloat(document.getElementById('precoDiversos').value) || 0;
    
    if (quantidade > 0 && precoPersonalizado > 0) {
        const total = quantidade * precoPersonalizado;
        document.getElementById('totalItemPedido').textContent = formatarMoeda(total);
    } else {
        document.getElementById('totalItemPedido').textContent = formatarMoeda(0);
    }
}

    document.getElementById('quantidadeCalculo').addEventListener('change', calcularTotal);
    document.getElementById('quantidadeCalculo').addEventListener('input', calcularTotal);

    // Botões da calculadora
    document.getElementById('adicionarProdutoCalculadora').addEventListener('click', adicionarProdutoCalculadora);
    document.getElementById('limparCalculadora').addEventListener('click', limparCalculadora);

    // Eventos para produtos do pedido
    document.getElementById('produtoPedido').addEventListener('change', function() {
        const produtoId = parseInt(this.value);
        if (produtoId) {
            const produto = produtos.find(p => p.id === produtoId);
            document.getElementById('precoUnitarioPedido').textContent = formatarMoeda(produto.preco);
            calcularTotalItemPedido();
        } else {
            document.getElementById('precoUnitarioPedido').textContent = formatarMoeda(0);
            document.getElementById('totalItemPedido').textContent = formatarMoeda(0);
        }
    });

    document.getElementById('quantidadePedido').addEventListener('change', calcularTotalItemPedido);
    document.getElementById('quantidadePedido').addEventListener('input', calcularTotalItemPedido);
    document.getElementById('quantidadePedido').addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault(); // Prevent form submission
            adicionarProdutoAoPedido(); // Call the function to add the product
        }
    });

    // Prevent form submission on Enter key for all inputs except the submit button
    document.getElementById('formPedido').addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
            e.preventDefault();
        }
    });
    document.getElementById('adicionarProdutoPedido').addEventListener('click', adicionarProdutoAoPedido);
    // Atualizar preview em tempo real
    document.getElementById('clientePedido').addEventListener('input', atualizarPreview);
    document.getElementById('horarioPedido').addEventListener('input', atualizarPreview);
    document.getElementById('observacoesPedido').addEventListener('input', atualizarPreview);
    document.getElementById('descricaoBolo').addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            adicionarProdutoAoPedido();
        }
    });
    document.getElementById('depositoPedido').addEventListener('input', function() {
        atualizarListaProdutosPedido();
        atualizarPreview();
    });
    document.getElementById('pedidoPago').addEventListener('change', atualizarPreview);

    // Marcar como editado manualmente quando o usuário digitar no campo valor
    document.getElementById('valorPedido').addEventListener('input', function() {
        if (this.value && this.value !== '') {
            valorPedidoEditadoManualmente = true;
        } else {
            valorPedidoEditadoManualmente = false;
        }
        atualizarPreview();
    });

    // Adicionar produto ao pedido quando pressionar ENTER no campo de valor do produto DIVERSOS
    document.getElementById('precoDiversos').addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            const produtoId = parseInt(document.getElementById('produtoPedido').value);
            const produto = produtos.find(p => p.id === produtoId);
            if (produto && produto.nome === 'DIVERSOS') {
                adicionarProdutoAoPedido();
            }
        }
    });


    // Pesquisa em Pedidos Realizados
    const inputPesquisaPedidos = document.getElementById('pesquisaPedidos');
    const btnLimparPesquisaPedidos = document.getElementById('limparPesquisaPedidos');
    if (inputPesquisaPedidos) {
        inputPesquisaPedidos.addEventListener('input', function() {
            termoPesquisaPedidos = this.value;
            if (btnLimparPesquisaPedidos) {
                btnLimparPesquisaPedidos.classList.toggle('hidden', !this.value);
            }
            atualizarListaPedidos();
        });
    }
    if (btnLimparPesquisaPedidos && inputPesquisaPedidos) {
        btnLimparPesquisaPedidos.addEventListener('click', function() {
            inputPesquisaPedidos.value = '';
            termoPesquisaPedidos = '';
            this.classList.add('hidden');
            atualizarListaPedidos();
            inputPesquisaPedidos.focus();
        });
    }

    // Inicialização
    carregarEstadoContabilidade();
    atualizarListaProdutos();
    atualizarSelectProdutos();
    atualizarSelectProdutosPedido();
    atualizarListaPedidos();
    atualizarPreview();
    atualizarListaCalculadora();
    atualizarListaProdutosPedido();
    
    // Inicializar modo da comanda (padrão: impressão)
    setComandaMode(true);

    // Inicializar Kits Festas
    inicializarKitsFestas();

    // Inicializar aba Produção do Dia
    atualizarAbaProducao();
    const tabProducaoBtn = document.getElementById('tabProducao');
    if (tabProducaoBtn) {
        tabProducaoBtn.addEventListener('click', atualizarAbaProducao);
    }
});

// Função para alternar entre modos da comanda
function setComandaMode(printMode) {
    isComandaPrintMode = printMode;
    const previewNotinha = document.getElementById('previewNotinha');
    const toggleCopyBtn = document.getElementById('toggleCopyMode');
    const togglePrintBtn = document.getElementById('togglePrintMode');
    
    if (printMode) {
        // Modo impressão: negrito e sem cabeçalho
        previewNotinha.classList.add('print-mode');
        togglePrintBtn.classList.add('bg-white', 'text-pink-600', 'shadow-sm');
        togglePrintBtn.classList.remove('text-gray-500');
        toggleCopyBtn.classList.remove('bg-white', 'text-pink-600', 'shadow-sm');
        toggleCopyBtn.classList.add('text-gray-500');
    } else {
        // Modo copiar imagem: formato original
        previewNotinha.classList.remove('print-mode');
        toggleCopyBtn.classList.add('bg-white', 'text-pink-600', 'shadow-sm');
        toggleCopyBtn.classList.remove('text-gray-500');
        togglePrintBtn.classList.remove('bg-white', 'text-pink-600', 'shadow-sm');
        togglePrintBtn.classList.add('text-gray-500');
    }
}

function calcularTotal() {
    const produtoId = parseInt(document.getElementById('produtoSelecionado').value);
    const quantidade = parseFloat(document.getElementById('quantidadeCalculo').value);
    
    if (produtoId && quantidade > 0) {
        const produto = produtos.find(p => p.id === produtoId);
        const total = produto.preco * quantidade;
        document.getElementById('totalCalculo').textContent = formatarMoeda(total);
    }
}

function atualizarPreview() {
    pedidoVisualizadoId = null;
    // Nome do cliente em maiúsculo
    const nomeCliente = document.getElementById('clientePedido').value || '-';
    document.getElementById('previewCliente').textContent = nomeCliente.toUpperCase();

    document.getElementById('previewHorario').textContent = formatarDataHora(document.getElementById('horarioPedido').value) || '-';

    // Calcular total dos produtos e depósito
    const totalProdutos = produtosPedido.reduce((sum, item) => sum + item.total, 0);
    const deposito = parseFloat(document.getElementById('depositoPedido').value) || 0;
    const pedidoPago = document.getElementById('pedidoPago').checked;

    // Usar valor do campo valorPedido se foi editado manualmente, senão usar o calculado
    let valorRestante;
    if (valorPedidoEditadoManualmente && document.getElementById('valorPedido').value) {
        valorRestante = parseFloat(document.getElementById('valorPedido').value) || 0;
    } else {
        valorRestante = totalProdutos - deposito;
    }

    // Mostrar sempre o valor, mas com indicador de PAGO quando marcado
        const valorTotal = formatarMoeda(valorRestante);
                const valorDisplay = pedidoPago ? `${valorTotal} (PAGO)` : valorTotal;
                        document.getElementById('previewTotal').textContent = valorDisplay;
                                document.getElementById('previewTotal').className = pedidoPago ? 'font-bold text-lg text-green-600' : 'font-bold text-lg';
                                       // Update labels based on sinal (deposito)
                                               const labelValorPreview = document.getElementById('labelValorPreview');
                                                       const labelValorPrint = document.getElementById('labelValorPrint');
                                                             const hasSinal = deposito > 0 && !pedidoPago;
                                                                     if (labelValorPreview) {
                                                                            labelValorPreview.textContent = hasSinal ? 'VALOR RESTANTE:' : 'VALOR:';
                                                                                }
                                                                                       if (labelValorPrint) {
                                                                                                   labelValorPrint.textContent = hasSinal ? 'VALOR RESTANTE:' : 'VALOR TOTAL:';
                                                                                                        }

    // Sincronizar valor total para modo de impressão SEMPRE
    const previewTotalPrint = document.getElementById('previewTotalPrint');
    if (previewTotalPrint) {
        previewTotalPrint.textContent = pedidoPago ? 'PAGO' : valorTotal;
        previewTotalPrint.className = pedidoPago ? 'valor-amount status-pago-texto' : 'valor-amount';
    }


    // Atualizar seção de depósito (esconder se pedido estiver pago)
    const previewDeposito = document.getElementById('previewDeposito');
    const previewDepositoTexto = document.getElementById('previewDepositoTexto');
    if (deposito > 0 && !pedidoPago) {
        previewDepositoTexto.textContent = `DEPÓSITO: ${formatarMoeda(deposito)}`;
        previewDeposito.style.display = 'block';
    } else {
        previewDeposito.style.display = 'none';
    }

    // Atualizar itens baseado nos produtos do pedido
    atualizarPreviewProdutos();

    // Atualizar observações em maiúsculo
    const observacoes = document.getElementById('observacoesPedido').value;
    const previewObservacoes = document.getElementById('previewObservacoes');
    const previewObservacoesTexto = document.getElementById('previewObservacoesTexto');
    if (observacoes.trim()) {
        previewObservacoesTexto.textContent = observacoes.toUpperCase();
        previewObservacoes.style.display = 'block';
    } else {
        previewObservacoes.style.display = 'none';
    }
}


function atualizarListaProdutos() {
    const tbody = document.getElementById('listaProdutos');
    tbody.innerHTML = produtos.map(produto => `
        <tr>
            <td class="px-6 py-4 whitespace-nowrap font-medium">${produto.nome}</td>
            <td class="px-6 py-4 whitespace-nowrap">${formatarMoeda(produto.preco)}</td>
            <td class="hidden sm:table-cell px-6 py-4">${produto.descricao || '-'}</td>
        </tr>
    `).join('');
}

function atualizarSelectProdutos() {
    const select = document.getElementById('produtoSelecionado');
    select.innerHTML = '<option value="">Selecione um produto</option>' + 
        produtos.map(p => 
            `<option value="${p.id}">${p.nome} - ${formatarMoeda(p.preco)}</option>`
        ).join('');
    
    // Também atualizar o select de produtos do pedido
    atualizarSelectProdutosPedido();
}

function normalizarTextoPesquisa(texto) {
    return String(texto || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
}

function atualizarListaPedidos() {
    const tbody = document.getElementById('listaPedidos');
    const termo = normalizarTextoPesquisa(termoPesquisaPedidos.trim());

    const pedidosFiltrados = termo
        ? pedidos.filter(pedido => {
            const status = pedido.pago ? 'pago' : 'pendente';
            const horarioFormatado = formatarDataHora(pedido.horario);
            const campos = [
                pedido.cliente,
                pedido.descricao,
                pedido.observacoes,
                horarioFormatado,
                status,
                String(pedido.numero || '')
            ];
            return campos.some(campo => normalizarTextoPesquisa(campo).includes(termo));
        })
        : pedidos;

    if (pedidosFiltrados.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="px-6 py-8 text-center text-sm text-gray-500">
                    ${termo ? 'Nenhum pedido encontrado para a pesquisa informada.' : 'Nenhum pedido registrado ainda.'}
                </td>
            </tr>
        `;
        return;
    }

    const pedidosOrdenados = [...pedidosFiltrados].sort((a, b) => {
        const timeA = a.dataCriacao ? new Date(a.dataCriacao).getTime() : 0;
        const timeB = b.dataCriacao ? new Date(b.dataCriacao).getTime() : 0;
        if (!isNaN(timeA) && !isNaN(timeB) && timeB !== timeA) {
            return timeB - timeA;
        }
        return (Number(b.id) || 0) - (Number(a.id) || 0);
    });

    tbody.innerHTML = pedidosOrdenados.map(pedido => `
        <tr class="${pedidoEditandoId === pedido.id ? 'pedido-row-editing' : ''}">
            <td class="px-3 py-3 font-medium truncate" title="${escaparHtml(pedido.cliente)}">${pedido.cliente}</td>
            <td class="hidden sm:table-cell px-3 py-3 whitespace-nowrap text-sm">${formatarDataHora(pedido.horario)}</td>
            <td class="px-3 py-3">
                <div class="w-full min-w-0">
                    <p class="text-sm text-gray-900 truncate" title="${escaparHtml(pedido.descricao)}">${pedido.descricao}</p>
                    ${pedido.observacoes ? `<p class="text-xs text-yellow-600 mt-1 truncate">⚠️ ${pedido.observacoes}</p>` : ''}
                </div>
            </td>
            <td class="px-3 py-3 whitespace-nowrap font-semibold tabular-nums text-sm">${formatarMoeda(pedido.valor)}</td>
            <td class="px-3 py-3 whitespace-nowrap">
                <button onclick="alternarStatusPagamento(${pedido.id})" class="${pedido.pago ? 'status-pago' : 'status-pendente'}" title="${pedido.pago ? 'Pedido Pago - Clique para marcar como pendente' : 'Pedido Pendente - Clique para marcar como pago'}">
                    <i class="fas ${pedido.pago ? 'fa-check-circle' : 'fa-clock'}"></i>
                    ${pedido.pago ? 'PAGO' : 'PENDENTE'}
                </button>
            </td>
            <td class="px-3 py-3 whitespace-nowrap">
                <button onclick="visualizarComanda(${pedido.id})" class="text-blue-600 hover:text-blue-900 mr-1.5" title="Visualizar / Editar Pedido">
                    <i class="fas fa-eye"></i>
                </button>
                <button onclick="imprimirComandaPedido(${pedido.id})" class="text-green-600 hover:text-green-900 mr-1.5" title="Imprimir Comanda">
                    <i class="fas fa-print"></i>
                </button>
                <button onclick="copiarComandaPedidoImagem(${pedido.id})" class="text-purple-600 hover:text-purple-900 mr-1.5" title="Copiar Imagem">
                    <i class="fas fa-copy"></i>
                </button>
                <button onclick="cancelarPedido(${pedido.id})" class="text-red-600 hover:text-red-900" title="Cancelar Pedido">
                    <i class="fas fa-times-circle"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Função para alternar status de pagamento do pedido
function alternarStatusPagamento(id) {
    const pedido = pedidos.find(p => p.id === id);
    if (pedido) {
        pedido.pago = !pedido.pago;
        if (pedidoEditandoId === id) {
            document.getElementById('pedidoPago').checked = pedido.pago;
            atualizarPreview();
        }
        salvarEstadoContabilidade();
        atualizarListaPedidos();
        showNotification(
            pedido.pago ? 'Pedido Pago!' : 'Pedido Pendente!', 
            `O pedido de ${pedido.cliente} foi marcado como ${pedido.pago ? 'PAGO' : 'PENDENTE'}.`, 
            pedido.pago ? 'success' : 'warning'
        );
    }
}


// Funções auxiliares
function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);
}

function formatarDataHora(dataHora) {
    if (!dataHora) return '-';
    const options = { 
        day: '2-digit', 
        month: '2-digit', 
        year: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
    };
    return new Date(dataHora).toLocaleDateString('pt-BR', options);
}

// Funções para os botões
function editarProduto(id) {
    const produto = produtos.find(p => p.id === id);
    if (produto) {
        document.getElementById('nomeProduto').value = produto.nome;
        document.getElementById('precoProduto').value = produto.preco;
        document.getElementById('descricaoProduto').value = produto.descricao || '';
        
        // Remover o produto para atualização
        produtos = produtos.filter(p => p.id !== id);
        
        // Rolar para o formulário
        document.getElementById('formProduto').scrollIntoView({ behavior: 'smooth' });
    }
}

function excluirProduto(id) {
    const produto = produtos.find(p => p.id === id);
    showConfirmationModal(
        'Excluir Produto',
        `Tem certeza que deseja excluir o produto "${produto.nome}"? Use CTRL+Z para desfazer.`,
        function() {
            registrarUndo('excluirProduto', { produto: { ...produto } });
            produtos = produtos.filter(p => p.id !== id);
            atualizarListaProdutos();
            atualizarSelectProdutos();
            showNotification('Produto Excluído!', 'O produto foi removido do catálogo.', 'warning');
        },
        null,
        'Sim, Excluir',
        'Cancelar'
    );
}

function atualizarModoEdicaoUI() {
    const titulo = document.getElementById('tituloFormPedido');
    const subtitulo = document.getElementById('subtituloFormPedido');
    const banner = document.getElementById('bannerEdicaoPedido');
    const textoBanner = document.getElementById('textoEdicaoPedido');
    const btnSalvar = document.getElementById('btnSalvarPedido');

    const pedido = pedidoEditandoId !== null ? pedidos.find(p => p.id === pedidoEditandoId) : null;

    if (pedido) {
        if (titulo) titulo.textContent = 'Visualizando / Editando Pedido';
        if (subtitulo) subtitulo.textContent = 'Altere qualquer informação ou item e clique em Salvar Alterações para atualizar este pedido.';
        if (textoBanner) {
            const numeroFormatado = String(pedido.numero || pedido.id).padStart(3, '0');
            textoBanner.textContent = `Editando Pedido #${numeroFormatado} — ${(pedido.cliente || '').toUpperCase()}`;
        }
        if (banner) banner.classList.remove('hidden');
        if (btnSalvar) btnSalvar.innerHTML = '<i class="fas fa-save mr-2"></i> Salvar Alterações';
    } else {
        pedidoEditandoId = null;
        if (titulo) titulo.textContent = 'Novo Pedido';
        if (subtitulo) subtitulo.textContent = 'Crie um novo pedido no sistema e acompanhe a comanda ao lado.';
        if (banner) banner.classList.add('hidden');
        if (btnSalvar) btnSalvar.innerHTML = '<i class="fas fa-check-circle mr-2"></i> Finalizar Pedido';
    }
}

function resetarFormularioPedido() {
    const form = document.getElementById('formPedido');
    if (form) form.reset();

    produtosPedido = [];
    valorPedidoEditadoManualmente = false;
    pedidoEditandoId = null;
    pedidoVisualizadoId = null;

    document.getElementById('depositoPedido').value = '0';
    document.getElementById('pedidoPago').checked = false;
    document.getElementById('descricaoBoloContainer').classList.add('hidden');
    document.getElementById('diversosContainer').classList.add('hidden');
    document.getElementById('labelQuantidadePedido').textContent = 'Quantidade';
    document.getElementById('precoUnitarioPedido').textContent = formatarMoeda(0);
    document.getElementById('totalItemPedido').textContent = formatarMoeda(0);

    atualizarListaProdutosPedido();
    atualizarPreviewProdutos();
    atualizarPreview();
    atualizarModoEdicaoUI();
    atualizarListaPedidos();
}

function cancelarEdicaoPedido() {
    resetarFormularioPedido();
    showNotification('Edição Cancelada', 'O pedido original foi mantido sem alterações.', 'info');
}

function preencherPreviewPedido(pedido) {
    if (!pedido) return;
    pedidoVisualizadoId = pedido.id;

    // Preenche a pré-visualização exatamente como a comanda real
    document.getElementById('previewCliente').textContent = (pedido.cliente || '-').toUpperCase();
    document.getElementById('previewHorario').textContent = formatarDataHora(pedido.horario);
    const valorFormatado = formatarMoeda(pedido.valor);
    const previewTotal = document.getElementById('previewTotal');
    previewTotal.textContent = pedido.pago ? `${valorFormatado} (PAGO)` : valorFormatado;
    previewTotal.className = pedido.pago ? 'font-bold text-lg text-green-600' : 'font-bold text-lg';

    const previewNumero = document.getElementById('previewNumero');
    if (previewNumero) {
        previewNumero.textContent = String(pedido.numero).padStart(3, '0');
    }

    const previewItens = document.getElementById('previewItens');
    if (Array.isArray(pedido.produtos) && pedido.produtos.length > 0) {
        previewItens.innerHTML = renderizarItensComanda(pedido.produtos);
    } else {
        previewItens.innerHTML = pedido.descricao.split('\n').map(linha =>
            linha.trim() ? `<p class="mb-1">• ${linha.trim()}</p>` : ''
        ).join('');
    }

    const previewObservacoes = document.getElementById('previewObservacoes');
    const previewObservacoesTexto = document.getElementById('previewObservacoesTexto');
    if (pedido.observacoes && pedido.observacoes.trim()) {
        previewObservacoesTexto.textContent = pedido.observacoes;
        previewObservacoes.style.display = 'block';
    } else {
        previewObservacoes.style.display = 'none';
    }

    // Atualizar seção de depósito (esconder se pedido estiver pago)
    const previewDeposito = document.getElementById('previewDeposito');
    const previewDepositoTexto = document.getElementById('previewDepositoTexto');
    const hasSinal = Boolean(pedido.deposito && pedido.deposito > 0 && !pedido.pago);
    if (hasSinal) {
        previewDepositoTexto.textContent = `DEPÓSITO: ${formatarMoeda(pedido.deposito)}`;
        previewDeposito.style.display = 'block';
    } else {
        previewDeposito.style.display = 'none';
    }

    const labelValorPreview = document.getElementById('labelValorPreview');
    if (labelValorPreview) {
        labelValorPreview.textContent = hasSinal ? 'VALOR RESTANTE:' : 'VALOR:';
    }
    const labelValorPrint = document.getElementById('labelValorPrint');
    if (labelValorPrint) {
        labelValorPrint.textContent = hasSinal ? 'VALOR RESTANTE:' : 'VALOR TOTAL:';
    }

    // Atualizar checkbox de pedido pago na visualização
    document.getElementById('pedidoPago').checked = pedido.pago || false;

    // Atualizar preview de impressão
    const previewTotalPrint = document.getElementById('previewTotalPrint');
    if (previewTotalPrint) {
        previewTotalPrint.textContent = pedido.pago ? 'PAGO' : valorFormatado;
        previewTotalPrint.className = pedido.pago ? 'valor-amount status-pago-texto' : 'valor-amount';
    }
}

function visualizarComanda(id) {
    const pedido = pedidos.find(p => p.id === id);
    if (!pedido) return;

    pedidoEditandoId = pedido.id;
    pedidoVisualizadoId = null;

    document.getElementById('clientePedido').value = pedido.cliente || '';
    document.getElementById('horarioPedido').value = pedido.horario || '';
    document.getElementById('depositoPedido').value = pedido.deposito !== undefined && pedido.deposito !== null ? pedido.deposito : 0;
    document.getElementById('observacoesPedido').value = pedido.observacoes || '';
    document.getElementById('pedidoPago').checked = Boolean(pedido.pago);

    // Limpar campos auxiliares de adição de produto
    document.getElementById('produtoPedido').value = '';
    document.getElementById('quantidadePedido').value = 0;
    document.getElementById('descricaoBolo').value = '';
    document.getElementById('nomeDiversos').value = '';
    document.getElementById('precoDiversos').value = '';
    document.getElementById('descricaoBoloContainer').classList.add('hidden');
    document.getElementById('diversosContainer').classList.add('hidden');
    document.getElementById('labelQuantidadePedido').textContent = 'Quantidade';
    document.getElementById('precoUnitarioPedido').textContent = formatarMoeda(0);
    document.getElementById('totalItemPedido').textContent = formatarMoeda(0);

    produtosPedido = clonarProdutos(pedido.produtos);

    const totalProdutos = produtosPedido.reduce((sum, item) => sum + (parseFloat(item.total) || 0), 0);
    const depositoNum = parseFloat(pedido.deposito) || 0;
    const esperado = totalProdutos - depositoNum;
    const valorSalvo = parseFloat(pedido.valor);

    if (!isNaN(valorSalvo) && Math.abs(valorSalvo - esperado) > 0.01) {
        valorPedidoEditadoManualmente = true;
        document.getElementById('valorPedido').value = valorSalvo.toFixed(2);
    } else {
        valorPedidoEditadoManualmente = false;
        document.getElementById('valorPedido').value = esperado.toFixed(2);
    }

    const previewNumero = document.getElementById('previewNumero');
    if (previewNumero) {
        previewNumero.textContent = String(pedido.numero).padStart(3, '0');
    }

    atualizarListaProdutosPedido();
    atualizarPreviewProdutos();
    atualizarPreview();
    atualizarModoEdicaoUI();
    atualizarListaPedidos();

    if (!document.getElementById('contentPedidos').classList.contains('active')) {
        document.getElementById('tabPedidos').click();
    }
    const cardFormulario = document.getElementById('formPedido')?.closest('.lourdes-card');
    if (cardFormulario) {
        cardFormulario.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    showNotification('Pedido Carregado', `Visualizando pedido de ${pedido.cliente}. Você pode editar e salvar as alterações.`, 'info');
}


function imprimirComanda() {
    // Temporariamente ativar modo impressão se não estiver ativo
    const wasInPrintMode = isComandaPrintMode;
    if (!wasInPrintMode) {
        setComandaMode(true);
    }

    const restaurar = () => {
        if (!wasInPrintMode) {
            setComandaMode(false);
        }
    };

    if (!wasInPrintMode && typeof window.addEventListener === 'function') {
        window.addEventListener('afterprint', restaurar, { once: true });
    }

    // Imprimir
    window.print();

    // Fallback para restaurar modo anterior após impressão
    if (!wasInPrintMode) {
        setTimeout(restaurar, 1000);
    }
}

function imprimirComandaPedido(id) {
    const pedido = pedidos.find(p => p.id === id);
    if (!pedido) return;
    preencherPreviewPedido(pedido);
    imprimirComanda();
}

function copiarComandaImagem() {
    const receiptElement = document.getElementById('previewNotinha');
    
    if (!receiptElement) {
        showNotification('Erro!', 'Elemento da comanda não encontrado.', 'error');
        return;
    }

    // Temporariamente desativar modo impressão se estiver ativo
    const wasInPrintMode = isComandaPrintMode;
    if (wasInPrintMode) {
        setComandaMode(false);
    }

    // Mostrar loading
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Copiando...';
    button.disabled = true;

    // Aguardar um pouco para a mudança de modo ser aplicada
    setTimeout(() => {
        // Capturar diretamente o elemento da comanda com margem para borda
        html2canvas(receiptElement, {
            backgroundColor: '#ffffff',
            scale: 2,
            useCORS: true,
            allowTaint: true,
            width: receiptElement.offsetWidth + 40,
            height: receiptElement.offsetHeight + 40,
            x: -20,
            y: -20
        }).then(canvas => {
            canvas.toBlob(blob => {
                if (blob) {
                    // Tentar usar a API moderna de clipboard
                    if (navigator.clipboard && window.ClipboardItem) {
                        navigator.clipboard.write([
                            new ClipboardItem({
                                'image/png': blob
                            })
                        ]).then(() => {
                            showNotification('Sucesso!', 'Imagem da comanda copiada para a área de transferência!', 'success');
                        }).catch(err => {
                            console.error('Erro ao copiar:', err);
                            fallbackCopyImage(canvas);
                        });
                    } else {
                        // Fallback para navegadores mais antigos
                        fallbackCopyImage(canvas);
                    }
                }
            }, 'image/png');
        }).catch(err => {
            console.error('Erro ao gerar imagem:', err);
            showNotification('Erro!', 'Não foi possível gerar a imagem da comanda.', 'error');
        }).finally(() => {
            // Restaurar botão
            button.innerHTML = originalText;
            button.disabled = false;
            
            // Restaurar modo anterior
            if (wasInPrintMode) {
                setTimeout(() => {
                    setComandaMode(true);
                }, 500);
            }
        });
    }, 200);
}

function fallbackCopyImage(canvas) {
    // Criar um link temporário para download
    const link = document.createElement('a');
    link.download = `comanda-${new Date().toISOString().slice(0, 10)}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    
    showNotification('Download!', 'A imagem foi baixada como fallback.', 'info');
}

function copiarComandaPedidoImagem(id) {
    const pedido = pedidos.find(p => p.id === id);
    if (!pedido) return;
    preencherPreviewPedido(pedido);
    setTimeout(() => {
        copiarComandaImagem();
    }, 1000);
}

function cancelarPedido(id) {
    const pedido = pedidos.find(p => p.id === id);
    showConfirmationModal(
        'Cancelar Pedido',
        `Tem certeza que deseja cancelar o pedido de "${pedido.cliente}"? Use CTRL+Z para desfazer.`,
        function() {
            registrarUndo('cancelarPedido', { pedido: { ...pedido, produtos: [...(pedido.produtos || [])] } });
            pedidos = pedidos.filter(p => p.id !== id);
            if (pedidoEditandoId === id) {
                resetarFormularioPedido();
            }
            salvarEstadoContabilidade();
            atualizarListaPedidos();
            if (contagemAtiva) atualizarAbaProducao();
            showNotification('Pedido Cancelado!', `Pedido de ${pedido.cliente} foi cancelado.`, 'error');
        },
        null,
        'Sim, Cancelar',
        'Manter'
    );
}

// Funções da Calculadora
function adicionarProdutoCalculadora() {
    const produtoId = parseInt(document.getElementById('produtoSelecionado').value);
    const quantidade = parseFloat(document.getElementById('quantidadeCalculo').value);
    
    if (!produtoId) {
        showNotification('Erro!', 'Selecione um produto primeiro.', 'error');
        return;
    }
    
    if (!quantidade || quantidade <= 0) {
        showNotification('Erro!', 'Digite uma quantidade válida.', 'error');
        return;
    }
    
    const produto = produtos.find(p => p.id === produtoId);
    let precoFinal = produto.preco;

    // Para Salgado Mix, usar preço fixo de 1.00
    if (produto.id === 1) {
        precoFinal = 1.00;
    }

    // Para salgados fritos promocionais, usar preço dinâmico
    if (produto.tipoSalgado === 'frito_promocional') {
        // Criar lista temporária para calcular o preço
        const listaTemp = [...produtosCalculadora, { id: produtoId, quantidade: quantidade }];
        precoFinal = calcularPrecoSalgadoFrito(listaTemp);
    }
    
    const total = precoFinal * quantidade;
    
    const itemCalculadora = {
        id: produtoId,
        nome: produto.nome,
        preco: precoFinal,
        quantidade: quantidade,
        total: total
    };
    
    produtosCalculadora.push(itemCalculadora);
    
    // Recalcular preços de todos os salgados fritos promocionais
    recalcularPrecosCalculadora();
    
    // Limpar seleção
    document.getElementById('produtoSelecionado').value = '';
    document.getElementById('quantidadeCalculo').value = 0;
    document.getElementById('precoUnitario').textContent = formatarMoeda(0);
    document.getElementById('totalCalculo').textContent = formatarMoeda(0);
    
    showNotification('Produto Adicionado!', `${produto.nome} foi adicionado à calculadora.`, 'success');
}

function limparCalculadora() {
    registrarUndo('limparCalculadora', { produtos: [...produtosCalculadora] });
    produtosCalculadora = [];
    atualizarListaCalculadora();
    showNotification('Lista Limpa!', 'Todos os produtos foram removidos da calculadora.', 'info');
}

function removerProdutoCalculadora(index) {
    const produto = produtosCalculadora[index];
    registrarUndo('removerProdutoCalculadora', { produto: { ...produto }, index });
    produtosCalculadora.splice(index, 1);
    
    // Recalcular preços após remoção
    recalcularPrecosCalculadora();
    
    showNotification('Produto Removido!', `${produto.nome} foi removido da calculadora.`, 'warning');
}

function atualizarListaCalculadora() {
    const lista = document.getElementById('listaProdutosCalculadora');
    const totalGeral = document.getElementById('totalGeralCalculadora');
    
    if (produtosCalculadora.length === 0) {
        lista.innerHTML = '<p class="text-sm text-gray-500 italic">Nenhum produto adicionado</p>';
        totalGeral.textContent = formatarMoeda(0);
        return;
    }
    
    // Calcular total de salgados fritos promocionais para mostrar informação
    const totalSalgadosPromocionais = produtosCalculadora
        .filter(item => {
            const produto = produtos.find(p => p.id === item.id);
            return produto && produto.tipoSalgado === 'frito_promocional';
        })
        .reduce((total, item) => total + item.quantidade, 0);
    
    lista.innerHTML = produtosCalculadora.map((item, index) => {
        const produto = produtos.find(p => p.id === item.id);
        const isSalgadoPromocional = produto && produto.tipoSalgado === 'frito_promocional';
        
        return `
        <div class="flex justify-between items-center bg-gray-50 p-2 rounded">
            <div class="flex-1">
                <span class="font-medium">${item.nome}</span>
                ${isSalgadoPromocional ? `<span class="text-xs bg-blue-100 text-blue-800 px-1 rounded ml-1">Promocional</span>` : ''}
                <br>
                <span class="text-sm text-gray-600">${item.quantidade}x ${formatarMoeda(item.preco)} = ${formatarMoeda(item.total)}</span>
            </div>
            <button onclick="removerProdutoCalculadora(${index})" class="text-red-600 hover:text-red-800 ml-2" title="Remover">
                <i class="fas fa-times"></i>
            </button>
        </div>
        `;
    }).join('');
    
    // Adicionar informação sobre a regra de preço se houver salgados promocionais
    if (totalSalgadosPromocionais > 0) {
        const infoRegra = document.createElement('div');
        infoRegra.className = 'bg-blue-50 border border-blue-200 p-2 rounded mt-2 text-xs';
        infoRegra.innerHTML = `
            <div class="font-medium text-blue-800">📋 Regra de Preço Salgados Fritos:</div>
            <div class="text-blue-700">
                Total salgados promocionais: ${totalSalgadosPromocionais} unidades<br>
                Preço aplicado: ${formatarMoeda(1.00)} por unidade<br>
                <span class="text-xs">⚠️ Desconto removido (preço fixo)</span>
            </div>
        `;
        lista.appendChild(infoRegra);
    }
    
    const valorTotal = produtosCalculadora.reduce((sum, item) => sum + item.total, 0);
    totalGeral.textContent = formatarMoeda(valorTotal);
}

// Funções para Produtos do Pedido
function atualizarSelectProdutosPedido() {
    const select = document.getElementById('produtoPedido');
    select.innerHTML = '<option value="">Selecione um produto</option>' + 
        produtos.map(p => 
            `<option value="${p.id}">${p.nome} - ${formatarMoeda(p.preco)}</option>`
        ).join('');
}

function calcularTotalItemPedido() {
    const produtoId = parseInt(document.getElementById('produtoPedido').value);
    const quantidade = parseFloat(document.getElementById('quantidadePedido').value);

    if (produtoId) {
        const produto = produtos.find(p => p.id === produtoId);
        let precoFinal = produto.preco;
        // Para Salgado Mix, usar preço fixo de 1.00
        if (produto.id === 1) {
            precoFinal = 1.00;
        }
        document.getElementById('precoUnitarioPedido').textContent = formatarMoeda(precoFinal);
        if (quantidade > 0) {
            const total = precoFinal * quantidade;
            document.getElementById('totalItemPedido').textContent = formatarMoeda(total);
        } else {
            document.getElementById('totalItemPedido').textContent = formatarMoeda(0);
        }
    } else {
        document.getElementById('precoUnitarioPedido').textContent = formatarMoeda(0);
        document.getElementById('totalItemPedido').textContent = formatarMoeda(0);
    }
}

function adicionarProdutoAoPedido() {
    const produtoId = parseInt(document.getElementById('produtoPedido').value);
    const quantidade = parseFloat(document.getElementById('quantidadePedido').value);
    const descricaoBolo = document.getElementById('descricaoBolo').value.trim();

    if (!produtoId) {
        showNotification('Erro!', 'Selecione um produto primeiro.', 'error');
        return;
    }

    if (!quantidade || quantidade <= 0) {
        showNotification('Erro!', 'Digite uma quantidade válida.', 'error');
        return;
    }

    const produto = produtos.find(p => p.id === produtoId);
    let precoFinal = produto.preco;

    // Para produto DIVERSOS, usar preço personalizado
    if (produto.nome === 'DIVERSOS') {
        const nomePersonalizado = document.getElementById('nomeDiversos').value.trim();
        const precoPersonalizado = parseFloat(document.getElementById('precoDiversos').value);

        if (!nomePersonalizado) {
            showNotification('Erro!', 'Digite o nome do produto diversos.', 'error');
            return;
        }

        if (!precoPersonalizado || precoPersonalizado <= 0) {
            showNotification('Erro!', 'Digite um preço válido para o produto diversos.', 'error');
            return;
        }

        precoFinal = precoPersonalizado;
    }

    // Para Salgado Mix, usar preço fixo de 1.00
    if (produto.id === 1) {
        precoFinal = 1.00;
    }

    // Para salgados fritos promocionais, usar preço dinâmico
    if (produto.tipoSalgado === 'frito_promocional') {
        // Criar lista temporária para calcular o preço
        const listaTemp = [...produtosPedido, { id: produtoId, quantidade: quantidade }];
        precoFinal = calcularPrecoSalgadoFrito(listaTemp);
    }

    // Para bolo, não contabilizar valor
    let total = precoFinal * quantidade;
    if (produto.nome.toLowerCase() === 'bolo') {
        precoFinal = 0;
        total = 0;
    }

    const itemPedido = {
        id: produtoId,
        nome: produto.nome,
        categoria: produto.categoria || 'Outros',
        preco: precoFinal,
        quantidade: quantidade,
        total: total,
        descricaoBolo: produto.nome.toLowerCase() === 'bolo' ? descricaoBolo : '',
        nomePersonalizado: produto.nome === 'DIVERSOS' ? document.getElementById('nomeDiversos').value.trim() : ''
    };

    produtosPedido.push(itemPedido);

    // Recalcular preços de todos os salgados fritos promocionais
    recalcularPrecosPedido();

    // Limpar seleção e campos
    document.getElementById('produtoPedido').value = '';
    document.getElementById('quantidadePedido').value = 0;
    document.getElementById('descricaoBolo').value = '';
    document.getElementById('nomeDiversos').value = '';
    document.getElementById('precoDiversos').value = '';
    document.getElementById('precoUnitarioPedido').textContent = formatarMoeda(0);
    document.getElementById('totalItemPedido').textContent = formatarMoeda(0);

    // Esconder containers e restaurar label
    document.getElementById('descricaoBoloContainer').classList.add('hidden');
    document.getElementById('diversosContainer').classList.add('hidden');
    document.getElementById('labelQuantidadePedido').textContent = 'Quantidade';

    // Atualizar preview
    atualizarPreviewProdutos();
    atualizarPreview();

    const nomeExibir = produto.nome === 'DIVERSOS' ? itemPedido.nomePersonalizado : produto.nome;
    showNotification('Produto Adicionado!', `${nomeExibir} foi adicionado ao pedido.`, 'success');

}

function atualizarListaProdutosPedido() {
    const lista = document.getElementById('produtosPedidoLista');
    const totalPedido = document.getElementById('totalPedidoCalculado');

    if (produtosPedido.length === 0) {
        lista.innerHTML = '<p class="text-sm text-gray-500 italic text-center py-4">Nenhum produto adicionado ao pedido</p>';
        totalPedido.textContent = formatarMoeda(0);
        return;
    }

    // Calcular total de salgados fritos promocionais para mostrar informação
    const totalSalgadosPromocionais = produtosPedido
        .filter(item => {
            const produto = produtos.find(p => p.id === item.id);
            return produto && produto.tipoSalgado === 'frito_promocional';
        })
        .reduce((total, item) => total + item.quantidade, 0);

    lista.innerHTML = produtosPedido.map((item, index) => {
        const produto = produtos.find(p => p.id === item.id);
        const isSalgadoPromocional = produto && produto.tipoSalgado === 'frito_promocional';

        // For bolo, show KG instead of quantidade, show description, hide price and total
        if (produto && produto.nome.toLowerCase() === 'bolo') {
            return `
            <div class="flex justify-between items-center bg-gray-50 p-3 rounded mb-2">
                <div class="flex-1">
                    <div class="font-medium text-gray-900">
                        ${item.nome} - ${item.descricaoBolo ? item.descricaoBolo : ''}
                    </div>
                    <div class="text-sm text-gray-600">
                        ${item.quantidade} KG
                    </div>
                </div>
                <button onclick="removerProdutoPedido(${index})" class="text-red-600 hover:text-red-800 ml-2 p-1" title="Remover">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            `;
        }

        return `
        <div class="flex justify-between items-center bg-gray-50 p-3 rounded mb-2">
            <div class="flex-1">
                <div class="font-medium text-gray-900">
                    ${item.nome}
                    ${isSalgadoPromocional ? `<span class="text-xs bg-blue-100 text-blue-800 px-1 rounded ml-1">Promocional</span>` : ''}
                </div>
                <div class="text-sm text-gray-600">
                    ${item.quantidade}x ${formatarMoeda(item.preco)} = ${formatarMoeda(item.total)}
                </div>
            </div>
            <button onclick="removerProdutoPedido(${index})" class="text-red-600 hover:text-red-800 ml-2 p-1" title="Remover">
                <i class="fas fa-times"></i>
            </button>
        </div>
        `;
    }).join('');

    const valorTotalProdutos = produtosPedido.reduce((sum, item) => sum + item.total, 0);
    const deposito = parseFloat(document.getElementById('depositoPedido').value) || 0;
    const valorRestante = valorTotalProdutos - deposito;

    totalPedido.textContent = formatarMoeda(valorRestante);

    // Atualizar campo valor total do pedido somente se não foi editado manualmente
    if (!valorPedidoEditadoManualmente) {
        document.getElementById('valorPedido').value = valorRestante.toFixed(2);
    }
}

function removerProdutoPedido(index) {
    const produto = produtosPedido[index];
    registrarUndo('removerProdutoPedido', { produto: { ...produto }, index });
    produtosPedido.splice(index, 1);
    
    // Recalcular preços após remoção
    recalcularPrecosPedido();
    atualizarListaProdutosPedido();
    atualizarPreviewProdutos();
    atualizarPreview();
    
    showNotification('Produto Removido!', `${produto.nome} foi removido do pedido.`, 'warning');
}

function renderizarItensComanda(itens) {
    const isPrintMode = document.getElementById('previewNotinha').classList.contains('print-mode');

    return itens.map(item => {
        // Se for um kit, usar descrição especial com quantidades específicas
        if (item.isKit) {
            const kit = kitsFestas[item.kitDetalhes.tamanho];
            let descricaoKit = `KIT ${kit.pessoas} PESSOAS:\n`;
            descricaoKit += `• ${kit.bolo} BOLO SABOR ${item.kitDetalhes.sabor.toUpperCase()}\n`;
            
            // Implementar a funcionalidade solicitada: especificar quantidades de cada salgado
            if (item.kitDetalhes.tipoSalgados === 'sortidos') {
                descricaoKit += `• ${kit.salgados} SALGADOS (SORTIDOS)\n`;
            } else if (item.kitDetalhes.tipoSalgados === 'escolha') {
                // Check if custom quantities are set and valid
                const hasCustomQuantities = Object.values(item.kitDetalhes.quantidadesCustom).some(qty => (parseInt(qty) || 0) > 0);
                const totalCustom = Object.values(item.kitDetalhes.quantidadesCustom).reduce((sum, qty) => sum + (parseInt(qty) || 0), 0);

                if (hasCustomQuantities && totalCustom === kit.salgados) {
                    // Use custom quantities
                    const salgadosCustom = item.kitDetalhes.salgadosEscolhidos
                        .map(salgado => {
                            const qty = item.kitDetalhes.quantidadesCustom[salgado] || 0;
                            return qty > 0 ? `• ${qty}x ${salgado.toUpperCase()}` : null;
                        })
                        .filter(item => item !== null)
                        .join('\n');
                    descricaoKit += `${salgadosCustom}\n`;
                } else {
                    // Use automatic distribution
                    const distribuicao = calcularDistribuicaoSalgados(kit.salgados, item.kitDetalhes.salgadosEscolhidos);
                    const salgadosDetalhados = distribuicao.map(s => `• ${s.quantidade}x ${s.tipo.toUpperCase()}`).join('\n');
                    descricaoKit += `${salgadosDetalhados}\n`;
                }
            }
            
            descricaoKit += `• ${kit.doces} DOCES VARIADOS (${kit.caixasDoces} CAIXA${kit.caixasDoces > 1 ? 'S' : ''})`;
            
            const linhas = descricaoKit.split('\n');
            return linhas.map(linha => 
                linha.trim() ? `<p class="mb-1">${linha.trim()}</p>` : ''
            ).join('');
        }

        // Lógica normal para produtos regulares
        const produto = produtos.find(p => p.id === item.id);
        let nomeExibir = item.nome;
        
        if (isPrintMode && produto && produto.nomeAbreviado) {
            nomeExibir = produto.nomeAbreviado;
        }
        
        nomeExibir = nomeExibir.toUpperCase();

        if (produto && produto.nome.toLowerCase() === 'bolo') {
            const descricaoBoloUpper = item.descricaoBolo ? item.descricaoBolo.toUpperCase() : '';
            return `<p class="mb-1 flex justify-between">
                <span>• ${item.quantidade} KG ${nomeExibir} - ${descricaoBoloUpper}</span>
                <strong></strong>
            </p>`;
        }

        if (produto && produto.nome === 'DIVERSOS') {
            const nomePersonalizadoUpper = item.nomePersonalizado ? item.nomePersonalizado.toUpperCase() : nomeExibir;
            return `<p class="mb-1 flex justify-between">
                <span>• ${item.quantidade}x ${nomePersonalizadoUpper}</span>
                <strong>${formatarMoeda(item.total)}</strong>
            </p>`;
        }

        return `<p class="mb-1 flex justify-between">
            <span>• ${item.quantidade}x ${nomeExibir}</span>
            <strong>${formatarMoeda(item.total)}</strong>
        </p>`;
    }).join('');
}

function atualizarPreviewProdutos() {
    const previewItens = document.getElementById('previewItens');

    if (produtosPedido.length === 0) {
        if (pedidoVisualizadoId !== null) {
            const pedido = pedidos.find(p => p.id === pedidoVisualizadoId);
            if (pedido && Array.isArray(pedido.produtos) && pedido.produtos.length > 0) {
                previewItens.innerHTML = renderizarItensComanda(pedido.produtos);
                return;
            }
        }
        previewItens.innerHTML = '<p class="text-gray-500 italic">Aguardando produtos do pedido...</p>';
        return;
    }

    pedidoVisualizadoId = null;
    previewItens.innerHTML = renderizarItensComanda(produtosPedido);
}

// Inicializar eventos dos Kits Festas
function inicializarKitsFestas() {
    // Event listeners para seleção de kit
    const kitsRadios = document.querySelectorAll('input[name="kitSelecionado"]');
    kitsRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.checked) {
                selecionarKit(parseInt(this.value));
            }
        });
    });

    // Event listener para sabor do bolo
    document.getElementById('saborBolo').addEventListener('change', function() {
        const saborPersonalizadoContainer = document.getElementById('saborPersonalizadoContainer');

        if (this.value === 'personalizado') {
            // Mostrar campo personalizado
            saborPersonalizadoContainer.classList.remove('hidden');
            kitAtual.sabor = document.getElementById('saborBoloPersonalizado').value || '';
        } else {
            // Esconder campo personalizado e usar valor selecionado
            saborPersonalizadoContainer.classList.add('hidden');
            kitAtual.sabor = this.value;
        }

        atualizarPreviewKit();
        validarKit();
    });

    // Event listener para campo de texto personalizado
    document.getElementById('saborBoloPersonalizado').addEventListener('input', function() {
        if (document.getElementById('saborBolo').value === 'personalizado') {
            kitAtual.sabor = this.value;
            atualizarPreviewKit();
            validarKit();
        }
    });

    // Event listeners para tipo de salgados
    const tipoSalgadosRadios = document.querySelectorAll('input[name="tipoSalgados"]');
    tipoSalgadosRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            kitAtual.tipoSalgados = this.value;
            
            const selecaoSalgados = document.getElementById('selecaoSalgados');
            if (this.value === 'escolha') {
                selecaoSalgados.classList.remove('hidden');
            } else {
                selecaoSalgados.classList.add('hidden');
                // Limpar seleções e quantidades customizadas anteriores
                const checkboxes = document.querySelectorAll('input[name="salgadosEscolhidos"]');
                checkboxes.forEach(cb => {
                    cb.checked = false;
                    const qtyInput = cb.closest('label').querySelector('input[type="number"]');
                    if (qtyInput) {
                        qtyInput.disabled = true;
                        qtyInput.value = 0;
                    }
                });
                kitAtual.salgadosEscolhidos = [];
                kitAtual.quantidadesCustom = {};
                atualizarContadorSalgados();
                atualizarTotalSalgadosCustom();
            }
            
            atualizarPreviewKit();
            validarKit();
        });
    });

    // Event listeners para seleção de salgados específicos
    const salgadosCheckboxes = document.querySelectorAll('input[name="salgadosEscolhidos"]');
    salgadosCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const salgadosSelecionados = Array.from(document.querySelectorAll('input[name="salgadosEscolhidos"]:checked'))
                .map(cb => cb.value);

            // Limitar a 7 salgados
            if (salgadosSelecionados.length > 7) {
                this.checked = false;
                showNotification('Limite Atingido!', 'Você pode escolher no máximo 7 tipos de salgados.', 'warning');
                return;
            }

            kitAtual.salgadosEscolhidos = salgadosSelecionados;

            // Enable/disable quantity inputs
            const quantityInput = this.closest('label').querySelector('input[type="number"]');
            if (quantityInput) {
                if (this.checked) {
                    quantityInput.disabled = false;
                    quantityInput.value = kitAtual.quantidadesCustom[this.value] || 0;
                } else {
                    quantityInput.disabled = true;
                    quantityInput.value = 0;
                    delete kitAtual.quantidadesCustom[this.value];
                }
            }

            atualizarContadorSalgados();
            atualizarTotalSalgadosCustom();
            atualizarPreviewKit();
            validarKit();
        });
    });

    // Event listeners para inputs de quantidade customizada
    const quantityInputs = document.querySelectorAll('input[name^="quantidade"]');
    quantityInputs.forEach(input => {
        input.addEventListener('input', function() {
            // Map input names to checkbox values
            const nameToValueMap = {
                'quantidadeCoxinha': 'Coxinha',
                'quantidadeRisolesCarne': 'Risoles de carne',
                'quantidadeKibe': 'Kibe',
                'quantidadeBolinhoQueijo': 'Bolinha de queijo',
                'quantidadeCroquete': 'Croquete de presunto e queijo',
                'quantidadeCroqueteCheddarBacon': 'Croquete de cheddar e bacon',
                'quantidadeEnroladinhoVina': 'Enroladinho de Vina'
            };

            const checkboxValue = nameToValueMap[this.name];
            if (checkboxValue) {
                kitAtual.quantidadesCustom[checkboxValue] = parseInt(this.value) || 0;
                atualizarTotalSalgadosCustom();
                atualizarPreviewKit();
                validarKit();
            }
        });
    });

    // Event listener para botão adicionar kit
    document.getElementById('adicionarKit').addEventListener('click', adicionarKitAoPedido);
}

function selecionarKit(tamanho) {
    kitAtual.tamanho = tamanho;
    
    // Mostrar seção de personalização
    document.getElementById('kitPersonalizacao').style.display = 'block';
    
    // Atualizar preview e totais
    atualizarTotalSalgadosCustom();
    atualizarPreviewKit();
    
    // Validar kit
    validarKit();
}

function atualizarPreviewKit() {
    const kitPreview = document.getElementById('kitPreview');
    const kitDetalhes = document.getElementById('kitDetalhes');
    
    if (!kitAtual.tamanho) {
        kitPreview.style.display = 'block';
        kitDetalhes.classList.add('hidden');
        return;
    }
    
    // Obter o kit correto baseado no sabor (verifica se é morango)
    const kit = getKitPorSabor(kitAtual.tamanho, kitAtual.sabor);
    
    // Esconder mensagem inicial e mostrar detalhes
    kitPreview.style.display = 'none';
    kitDetalhes.classList.remove('hidden');
    
    // Atualizar informações básica
    document.getElementById('kitTitulo').textContent = `KIT ${kit.pessoas} PESSOAS`;
    document.getElementById('kitPreco').textContent = formatarMoeda(kit.preco);
    document.getElementById('kitBolo').textContent = kit.bolo;
    document.getElementById('kitSalgados').textContent = `${kit.salgados} unidades`;
    document.getElementById('kitDoces').textContent = `${kit.doces} unidades (${kit.caixasDoces} caixa${kit.caixasDoces > 1 ? 's' : ''})`;
    
    // Atualizar sabor
    document.getElementById('kitSabor').textContent = kitAtual.sabor || '-';
    
    // Atualizar tipo de salgados
    let tipoTexto = '-';
    if (kitAtual.tipoSalgados === 'sortidos') {
        tipoTexto = 'Sortidos (escolha da casa)';
    } else if (kitAtual.tipoSalgados === 'escolha') {
        tipoTexto = 'Escolha do cliente';
    }
    document.getElementById('kitTipoSalgados').textContent = tipoTexto;
    
    // Mostrar/esconder salgados escolhidos com quantidades específicas
    const kitSalgadosEscolhidos = document.getElementById('kitSalgadosEscolhidos');
    const listaSalgadosEscolhidos = document.getElementById('listaSalgadosEscolhidos');

    if (kitAtual.tipoSalgados === 'escolha' && kitAtual.salgadosEscolhidos.length > 0) {
        kitSalgadosEscolhidos.classList.remove('hidden');

        // Check if custom quantities are set
        const hasCustomQuantities = Object.values(kitAtual.quantidadesCustom).some(qty => (parseInt(qty) || 0) > 0);

        if (hasCustomQuantities) {
            // Show custom quantities (even if total doesn't match yet)
            listaSalgadosEscolhidos.innerHTML = kitAtual.salgadosEscolhidos
                .map(salgado => {
                    const qty = kitAtual.quantidadesCustom[salgado] || 0;
                    return qty > 0 ? `<div>• ${qty}x ${salgado}</div>` : null;
                })
                .filter(item => item !== null)
                .join('');
        } else {
            // Show automatic distribution
            const distribuicao = calcularDistribuicaoSalgados(kit.salgados, kitAtual.salgadosEscolhidos);
            listaSalgadosEscolhidos.innerHTML = distribuicao.map(salgado =>
                `<div>• ${salgado.quantidade}x ${salgado.tipo}</div>`
            ).join('');
        }
    } else {
        kitSalgadosEscolhidos.classList.add('hidden');
    }
}

function atualizarContadorSalgados() {
    const contador = document.getElementById('contadorSalgados');
    const selecionados = kitAtual.salgadosEscolhidos.length;

    contador.textContent = `${selecionados}/7 salgados selecionados`;

    if (selecionados === 7) {
        contador.classList.add('text-red-500');
        contador.classList.remove('text-gray-500');
    } else {
        contador.classList.remove('text-red-500');
        contador.classList.add('text-gray-500');
    }
}

function atualizarTotalSalgadosCustom() {
    const totalCustom = Object.values(kitAtual.quantidadesCustom).reduce((sum, qty) => sum + (parseInt(qty) || 0), 0);
    const kit = kitsFestas[kitAtual.tamanho];
    const totalSalgadosDisplay = document.getElementById('totalSalgadosCustom');

    if (totalSalgadosDisplay) {
        totalSalgadosDisplay.textContent = `Total: ${totalCustom}/${kit ? kit.salgados : 0}`;
        if (totalCustom === (kit ? kit.salgados : 0)) {
            totalSalgadosDisplay.classList.add('text-green-600');
            totalSalgadosDisplay.classList.remove('text-red-600');
        } else {
            totalSalgadosDisplay.classList.add('text-red-600');
            totalSalgadosDisplay.classList.remove('text-green-600');
        }
    }
}

function validarKit() {
    const botaoAdicionar = document.getElementById('adicionarKit');

    let valido = true;
    let mensagemErro = '';

    if (!kitAtual.tamanho) {
        valido = false;
        mensagemErro = 'Selecione um kit';
    } else if (!kitAtual.sabor) {
        valido = false;
        mensagemErro = 'Escolha o sabor do bolo';
    } else if (!kitAtual.tipoSalgados) {
        valido = false;
        mensagemErro = 'Escolha o tipo de salgados';
    } else if (kitAtual.tipoSalgados === 'escolha' && kitAtual.salgadosEscolhidos.length === 0) {
        valido = false;
        mensagemErro = 'Selecione pelo menos um tipo de salgado';
    } else if (kitAtual.tipoSalgados === 'escolha' && kitAtual.salgadosEscolhidos.length > 0) {
        // Only validate custom quantities if they are actually set
        const hasCustomQuantities = Object.values(kitAtual.quantidadesCustom).some(qty => (parseInt(qty) || 0) > 0);
        if (hasCustomQuantities) {
            // Check if custom quantities total matches kit total
            const kit = kitsFestas[kitAtual.tamanho];
            const totalCustom = Object.values(kitAtual.quantidadesCustom).reduce((sum, qty) => sum + (parseInt(qty) || 0), 0);
            if (totalCustom !== kit.salgados) {
                valido = false;
                mensagemErro = `Total deve ser ${kit.salgados} unidades (atual: ${totalCustom})`;
            }
        }
        // If no custom quantities are set, use automatic distribution - no validation needed
    }

    if (valido) {
        botaoAdicionar.disabled = false;
        botaoAdicionar.textContent = 'Adicionar Kit ao Pedido';
    } else {
        botaoAdicionar.disabled = true;
        botaoAdicionar.textContent = mensagemErro;
    }
}

function adicionarKitAoPedido() {
    if (!validarKitCompleto()) {
        return;
    }

    // Safeguard: Validate kit exists
    if (!kitAtual.tamanho || !kitsFestas[kitAtual.tamanho]) {
        showNotification('Erro!', 'Kit inválido. Selecione o kit novamente.', 'error');
        return;
    }

    // Obter o kit correto baseado no sabor (verifica se é morango)
    const kit = getKitPorSabor(kitAtual.tamanho, kitAtual.sabor);

    // Criar descrição detalhada do kit com quantidades específicas
    let descricaoKit = `KIT ${kit.pessoas} PESSOAS:\n`;
    descricaoKit += `• ${kit.bolo} bolo sabor ${kitAtual.sabor}\n`;

    if (kitAtual.tipoSalgados === 'sortidos') {
        descricaoKit += `• ${kit.salgados} salgados (sortidos)\n`;
    } else {
        // Check if custom quantities are provided and valid
        const hasCustomQuantities = Object.values(kitAtual.quantidadesCustom).some(qty => (parseInt(qty) || 0) > 0);
        const totalCustom = Object.values(kitAtual.quantidadesCustom).reduce((sum, qty) => sum + (parseInt(qty) || 0), 0);

        if (hasCustomQuantities && totalCustom === kit.salgados) {
            // Use custom quantities
            const salgadosCustom = kitAtual.salgadosEscolhidos
                .map(salgado => {
                    const qty = kitAtual.quantidadesCustom[salgado] || 0;
                    return qty > 0 ? `${qty}x ${salgado}` : null;
                })
                .filter(item => item !== null)
                .join(', ');
            descricaoKit += `• ${kit.salgados} salgados (${salgadosCustom})\n`;
        } else {
            // Use automatic distribution
            const distribuicao = calcularDistribuicaoSalgados(kit.salgados, kitAtual.salgadosEscolhidos);
            const salgadosDetalhados = distribuicao.map(s => `${s.quantidade}x ${s.tipo}`).join(', ');
            descricaoKit += `• ${kit.salgados} salgados (${salgadosDetalhados})\n`;
        }
    }

    descricaoKit += `• ${kit.doces} doces variados (${kit.caixasDoces} caixa${kit.caixasDoces > 1 ? 's' : ''})`;

    // Adicionar kit como produto especial ao pedido
    const itemKit = {
        id: `kit_${Date.now()}`, // ID único para o kit
        nome: `Kit Festa ${kit.pessoas} Pessoas`,
        preco: parseFloat(kit.preco) || 0,
        quantidade: 1,
        total: parseFloat(kit.preco) || 0,
        isKit: true,
        kitDetalhes: {
            tamanho: kitAtual.tamanho,
            sabor: kitAtual.sabor,
            tipoSalgados: kitAtual.tipoSalgados,
            salgadosEscolhidos: [...kitAtual.salgadosEscolhidos],
            quantidadesCustom: { ...kitAtual.quantidadesCustom },
            descricao: descricaoKit
        }
    };

    // Debug log
    console.log('=== KIT ADICIONADO ===', {
        tamanho: kitAtual.tamanho,
        pessoas: kit.pessoas,
        preco: itemKit.preco,
        total: itemKit.total,
        kitAtual,
        itemKit
    });

    produtosPedido.push(itemKit);
    console.log('produtosPedido após push:', produtosPedido.map(p => ({nome: p.nome, total: p.total})));
    atualizarListaProdutosPedido();
    atualizarPreview();

    // Atualizar displays
    atualizarListaProdutosPedido();
    atualizarPreviewProdutos();

    // Limpar seleção do kit
    limparSelecaoKit();

    // Ir para aba de pedidos
    document.getElementById('tabPedidos').click();

    showNotification('Kit Adicionado!', `Kit Festa ${kit.pessoas} Pessoas foi adicionado ao pedido.`, 'success');
}

function validarKitCompleto() {
    if (!kitAtual.tamanho) {
        showNotification('Erro!', 'Selecione um kit primeiro.', 'error');
        return false;
    }
    
    if (!kitAtual.sabor) {
        showNotification('Erro!', 'Escolha o sabor do bolo.', 'error');
        return false;
    }
    
    if (!kitAtual.tipoSalgados) {
        showNotification('Erro!', 'Escolha o tipo de salgados.', 'error');
        return false;
    }
    
    if (kitAtual.tipoSalgados === 'escolha' && kitAtual.salgadosEscolhidos.length === 0) {
        showNotification('Erro!', 'Selecione pelo menos um tipo de salgado.', 'error');
        return false;
    }
    
    return true;
}

function limparSelecaoKit() {
    // Resetar estado do kit
    kitAtual = {
        tamanho: null,
        sabor: '',
        tipoSalgados: '',
        salgadosEscolhidos: [],
        quantidadesCustom: {}
    };

    // Limpar seleções na interface
    const kitsRadios = document.querySelectorAll('input[name="kitSelecionado"]');
    kitsRadios.forEach(radio => radio.checked = false);

    document.getElementById('saborBolo').value = '';
    document.getElementById('saborBoloPersonalizado').value = '';
    document.getElementById('saborPersonalizadoContainer').classList.add('hidden');

    const tipoSalgadosRadios = document.querySelectorAll('input[name="tipoSalgados"]');
    tipoSalgadosRadios.forEach(radio => radio.checked = false);

    const salgadosCheckboxes = document.querySelectorAll('input[name="salgadosEscolhidos"]');
    salgadosCheckboxes.forEach(checkbox => {
        checkbox.checked = false;
        const quantityInput = checkbox.closest('label').querySelector('input[type="number"]');
        if (quantityInput) {
            quantityInput.disabled = true;
            quantityInput.value = 0;
        }
    });

    // Esconder seções
    document.getElementById('kitPersonalizacao').style.display = 'none';
    document.getElementById('selecaoSalgados').classList.add('hidden');

    // Resetar preview
    document.getElementById('kitPreview').style.display = 'block';
    document.getElementById('kitDetalhes').classList.add('hidden');

    // Resetar contador
    atualizarContadorSalgados();
    atualizarTotalSalgadosCustom();
}

// Função para criar e mostrar modal de confirmação personalizado
function showConfirmationModal(title, message, onConfirm, onCancel = null, confirmText = 'Sim, Limpar', cancelText = 'Cancelar') {
    // Criar elementos do modal
    const modal = document.createElement('div');
    modal.className = 'confirmation-modal';
    modal.id = 'confirmationModal';

    modal.innerHTML = `
        <div class="confirmation-modal-content">
            <div class="confirmation-modal-icon">
                🗑️
            </div>
            <div class="confirmation-modal-title">${title}</div>
            <div class="confirmation-modal-message">${message}</div>
            <div class="confirmation-modal-buttons">
                <button class="confirmation-modal-button cancel" id="confirmCancel">
                    <i class="fas fa-times mr-2"></i>${cancelText}
                </button>
                <button class="confirmation-modal-button confirm" id="confirmOk">
                    <i class="fas fa-check mr-2"></i>${confirmText}
                </button>
            </div>
        </div>
    `;

    // Adicionar ao body
    document.body.appendChild(modal);

    // Flag para prevenir múltiplas execuções
    let actionTaken = false;

    // Mostrar modal com animação
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);

    // Event listeners para os botões
    const cancelBtn = modal.querySelector('#confirmCancel');
    const confirmBtn = modal.querySelector('#confirmOk');

    function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    }

    cancelBtn.addEventListener('click', () => {
        if (actionTaken) return;
        actionTaken = true;
        closeModal();
        if (onCancel) onCancel();
        document.removeEventListener('keydown', handleKeydown);
    });

    confirmBtn.addEventListener('click', () => {
        if (actionTaken) return;
        actionTaken = true;
        closeModal();
        if (onConfirm) onConfirm();
        document.removeEventListener('keydown', handleKeydown);
    });

    // Fechar modal ao clicar fora
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            if (actionTaken) return;
            actionTaken = true;
            closeModal();
            if (onCancel) onCancel();
            document.removeEventListener('keydown', handleKeydown);
        }
    });

    // Fechar modal com ESC e confirmar com ENTER
    const handleKeydown = (e) => {
        if (e.key === 'Escape') {
            if (actionTaken) return;
            actionTaken = true;
            closeModal();
            if (onCancel) onCancel();
            document.removeEventListener('keydown', handleKeydown);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (actionTaken) return;
            actionTaken = true;
            closeModal();
            if (onConfirm) onConfirm();
            document.removeEventListener('keydown', handleKeydown);
        }
    };
    document.addEventListener('keydown', handleKeydown);

    // Focar no botão de confirmar para melhor acessibilidade
    setTimeout(() => {
        confirmBtn.focus();
    }, 100);
}

// Flag para prevenir múltiplas execuções da limpeza
let isLimpandoPedido = false;

// Função para limpar todas as informações do pedido
function limparTudoPedido() {
    // Prevenir múltiplas execuções
    if (isLimpandoPedido) return;
    isLimpandoPedido = true;

    showConfirmationModal(
        'Limpar Pedido',
        'Tem certeza que deseja limpar todas as informações do pedido? Use CTRL+Z para desfazer.',
        function() {
            // Snapshot completo do estado do pedido ANTES de limpar, para o undo
            const snapshot = {
                cliente: document.getElementById('clientePedido').value,
                horario: document.getElementById('horarioPedido').value,
                valor: document.getElementById('valorPedido').value,
                valorEditadoManualmente: valorPedidoEditadoManualmente,
                deposito: document.getElementById('depositoPedido').value,
                observacoes: document.getElementById('observacoesPedido').value,
                pago: document.getElementById('pedidoPago').checked,
                produtoPedido: document.getElementById('produtoPedido').value,
                quantidadePedido: document.getElementById('quantidadePedido').value,
                descricaoBolo: document.getElementById('descricaoBolo').value,
                nomeDiversos: document.getElementById('nomeDiversos').value,
                precoDiversos: document.getElementById('precoDiversos').value,
                descricaoBoloContainerHidden: document.getElementById('descricaoBoloContainer').classList.contains('hidden'),
                diversosContainerHidden: document.getElementById('diversosContainer').classList.contains('hidden'),
                labelQuantidadePedido: document.getElementById('labelQuantidadePedido').textContent,
                pedidoEditandoId: pedidoEditandoId,
                produtosPedidoSnapshot: clonarProdutos(produtosPedido)
            };
            registrarUndo('limparTudoPedido', snapshot);

            // Função executada quando confirmar
            // Limpar todos os campos do formulário
            document.getElementById('clientePedido').value = '';
            document.getElementById('horarioPedido').value = '';
            document.getElementById('valorPedido').value = '';
            valorPedidoEditadoManualmente = false;
            document.getElementById('depositoPedido').value = '';
            document.getElementById('observacoesPedido').value = '';
            document.getElementById('pedidoPago').checked = false;


            // Limpar campos de produto
            document.getElementById('produtoPedido').value = '';
            document.getElementById('quantidadePedido').value = 0;
            document.getElementById('descricaoBolo').value = '';
            document.getElementById('nomeDiversos').value = '';
            document.getElementById('precoDiversos').value = '';

            // Esconder containers especiais
            document.getElementById('descricaoBoloContainer').classList.add('hidden');
            document.getElementById('diversosContainer').classList.add('hidden');

            // Resetar labels
            document.getElementById('labelQuantidadePedido').textContent = 'Quantidade';

            // Limpar valores de preço
            document.getElementById('precoUnitarioPedido').textContent = formatarMoeda(0);
            document.getElementById('totalItemPedido').textContent = formatarMoeda(0);

            // Limpar lista de produtos do pedido e encerrar edição se ativa
            produtosPedido = [];
            pedidoEditandoId = null;
            pedidoVisualizadoId = null;
            atualizarListaProdutosPedido();

            // Atualizar preview e UI
            atualizarPreviewProdutos();
            atualizarPreview();
            atualizarModoEdicaoUI();
            atualizarListaPedidos();

            showNotification('Pedido Limpo!', 'Todas as informações do pedido foram removidas com sucesso.', 'success');

// Resetar flag após um pequeno delay para permitir nova execução se necessário
            setTimeout(() => {
                isLimpandoPedido = false;
            }, 1000);
        },
        function() {
            // Função executada quando cancelar (opcional)
            showNotification('Cancelado', 'A limpeza do pedido foi cancelada.', 'info');
            // Resetar flag
            isLimpandoPedido = false;
        }
    );
}

// ===== FUNÇÕES DE DETALHES DE PRODUÇÃO =====

function gerarHtmlProducaoInativa() {
    return `
        <div class="lourdes-card p-8 sm:p-12 text-center">
            <div class="producao-empty-icon mx-auto mb-4">
                <i class="fas fa-hourglass-start"></i>
            </div>
            <h3 class="text-lg font-semibold mb-1">Contagem do dia inativa</h3>
            <p class="text-sm text-gray-500 max-w-md mx-auto mb-5">Ative a contagem do dia para consolidar automaticamente todos os salgados, doces e bolos dos próximos pedidos.</p>
            <button type="button" onclick="toggleContagemDia()" class="btn-brand inline-flex items-center px-5 py-2.5 text-sm">
                <i class="fas fa-play mr-2"></i> Iniciar Contagem do Dia
            </button>
        </div>
    `;
}

function atualizarAbaProducao() {
    const btnIniciarContagem = document.getElementById('btnIniciarContagem');
    const btnReiniciarContagem = document.getElementById('btnReiniciarContagem');
    const statusContagemTexto = document.getElementById('statusContagemTexto');

    if (contagemAtiva && inicioContagemTimestamp) {
        if (btnIniciarContagem) {
            btnIniciarContagem.style.display = 'none';
        }
        if (btnReiniciarContagem) {
            btnReiniciarContagem.style.display = 'inline-flex';
        }
        if (statusContagemTexto) {
            const dataInicio = new Date(inicioContagemTimestamp);
            statusContagemTexto.className = 'producao-status-pill ativa';
            statusContagemTexto.innerHTML = `<span class="producao-status-dot"></span>Contagem ativa desde ${dataInicio.toLocaleTimeString('pt-BR')}`;
        }

        const totais = calcularDetalhesProducao();
        exibirDetalhesProducao(totais);
    } else {
        if (btnIniciarContagem) {
            btnIniciarContagem.style.display = 'inline-flex';
        }
        if (btnReiniciarContagem) {
            btnReiniciarContagem.style.display = 'none';
        }
        if (statusContagemTexto) {
            statusContagemTexto.className = 'producao-status-pill';
            statusContagemTexto.innerHTML = '<span class="producao-status-dot"></span>Contagem inativa';
        }

        const detalhesConteudo = document.getElementById('detalhesConteudo');
        if (detalhesConteudo) {
            detalhesConteudo.innerHTML = gerarHtmlProducaoInativa();
        }
    }
}

// Função para alternar (ativar) a contagem do dia
function toggleContagemDia() {
    if (!contagemAtiva) {
        // Ativar contagem
        contagemAtiva = true;
        inicioContagemTimestamp = new Date().toISOString();
        salvarEstadoContabilidade();
        atualizarAbaProducao();

        showNotification('Contagem Iniciada!', 'A contagem de produção foi iniciada. Todos os pedidos feitos a partir de agora serão contabilizados.', 'success');
    }
}

// Função para reiniciar a contagem
function reiniciarContagem() {
    showConfirmationModal(
        'Reiniciar Contagem',
        'Tem certeza que deseja reiniciar a contagem? Todos os totais serão zerados.',
        function() {
            // Resetar variáveis
            contagemAtiva = false;
            inicioContagemTimestamp = null;
            salvarEstadoContabilidade();
            atualizarAbaProducao();

            showNotification('Contagem Reiniciada!', 'A contagem foi reiniciada. Todos os totais foram zerados.', 'warning');
        },
        null,
        'Sim, Reiniciar',
        'Cancelar'
    );
}

// Normaliza o nome de um produto comparando sem diferenciação de maiúsculas/minúsculas com o catálogo
function normalizarNomeProduto(nome) {
    if (!nome) return '';
    const limpo = String(nome).trim();
    const encontrado = produtos.find(p => p.nome && p.nome.toLowerCase() === limpo.toLowerCase());
    return encontrado ? encontrado.nome : limpo;
}

// Distribui uma quantidade total inteira proporcionalmente pelos pesos usando o Método do Maior Resto
function distribuirProporcionalmente(quantidadeTotal, itensComPesos) {
    const numTotal = Number(quantidadeTotal);
    if (!numTotal || numTotal <= 0 || !Array.isArray(itensComPesos) || itensComPesos.length === 0) {
        return [];
    }

    const totalInt = Math.round(numTotal);
    if (totalInt <= 0) {
        return [];
    }

    const somaPesos = itensComPesos.reduce((sum, item) => sum + (item.peso || 0), 0);
    if (somaPesos <= 0) {
        return [];
    }

    const parciais = itensComPesos.map((item, index) => {
        const exato = (totalInt * item.peso) / somaPesos;
        const piso = Math.floor(exato);
        return {
            index,
            tipo: item.tipo,
            quantidade: piso,
            resto: exato - piso
        };
    });

    let faltante = totalInt - parciais.reduce((sum, p) => sum + p.quantidade, 0);
    const ordenadosPorResto = [...parciais].sort((a, b) => {
        if (b.resto !== a.resto) return b.resto - a.resto;
        return a.index - b.index;
    });

    for (let i = 0; i < faltante; i++) {
        ordenadosPorResto[i % ordenadosPorResto.length].quantidade += 1;
    }

    return parciais
        .filter(p => p.quantidade > 0)
        .map(p => ({ tipo: p.tipo, quantidade: p.quantidade }));
}

// Função para distribuir Salgado Mix em tipos individuais
function distribuirSalgadoMix(quantidade) {
    return distribuirProporcionalmente(quantidade, [
        { tipo: 'Coxinha', peso: 20 },
        { tipo: 'Risoles de carne', peso: 20 },
        { tipo: 'Bolinha de queijo', peso: 20 },
        { tipo: 'Kibe', peso: 20 },
        { tipo: 'Croquete de presunto e queijo', peso: 20 }
    ]);
}

// Função para distribuir Doce Mix 100un em tipos individuais
function distribuirDoceMix100(quantidadeUnidades) {
    return distribuirProporcionalmente(quantidadeUnidades, [
        { tipo: 'Brigadeiro', peso: 20 },
        { tipo: 'Beijinho', peso: 16 },
        { tipo: 'Dois Amores', peso: 16 },
        { tipo: 'Brigadeiro de Churros', peso: 16 },
        { tipo: 'Leite ninho com nutella', peso: 16 },
        { tipo: 'Surpresa de Uva', peso: 16 }
    ]);
}

// Função para distribuir Doce Mix 42un em tipos individuais (composição oficial da caixa: 7 de cada)
function distribuirDoceMix42(quantidadeUnidades) {
    return distribuirProporcionalmente(quantidadeUnidades, [
        { tipo: 'Brigadeiro', peso: 7 },
        { tipo: 'Beijinho', peso: 7 },
        { tipo: 'Dois Amores', peso: 7 },
        { tipo: 'Amendoim', peso: 7 },
        { tipo: 'Leite ninho com nutella', peso: 7 },
        { tipo: 'Surpresa de Uva', peso: 7 }
    ]);
}

// Função para distribuir Kit Festa salgados (igual ao Salgado Mix)
function distribuirKitSalgados(quantidadeKit) {
    return distribuirSalgadoMix(quantidadeKit);
}

// Função para distribuir Kit Festa doces (igual ao Doce Mix 42un por caixa)
function distribuirKitDoces(quantidadeKit, numeroCaixas) {
    if (numeroCaixas && numeroCaixas > 0) {
        return distribuirDoceMix42(numeroCaixas * 42);
    }
    if (quantidadeKit && quantidadeKit > 0) {
        return distribuirDoceMix42(quantidadeKit);
    }
    return [];
}

// Função para limpar e registrar o pedido
function limparERegistrarPedido() {
    const formPedido = document.getElementById('formPedido');

    if (produtosPedido.length === 0) {
        showNotification('Erro!', 'Adicione pelo menos um produto ao pedido antes de finalizar.', 'error');
        return;
    }

    formPedido.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
}

// Função para registrar e limpar (botão Limpar Tudo)
function registrarELimpar() {
    // Se não há produtos no pedido, apenas limpar
    if (produtosPedido.length === 0) {
        limparTudoPedido();
        return;
    }

    if (pedidoEditandoId !== null) {
        showConfirmationModal(
            'Salvar Alterações',
            'Você está editando um pedido existente. Deseja SALVAR as alterações antes de limpar a tela?',
            function() {
                const formPedido = document.getElementById('formPedido');
                formPedido.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
            },
            function() {
                limparTudoPedido();
            },
            'Sim, Salvar',
            'Não, apenas limpar'
        );
        return;
    }

    // Se há produtos, primeiro registrar o pedido e depois limpar
    showConfirmationModal(
        'Registrar Pedido',
        'Deseja REGISTRAR este pedido antes de limpar? Clique em "Sim, Registrar" para registrar ou "Não, apenas limpar" para apenas limpar.',
        function() {
            const formPedido = document.getElementById('formPedido');
            formPedido.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        },
        function() {
            // Não, apenas limpar
            limparTudoPedido();
        },
        'Sim, Registrar',
        'Não, apenas limpar'
    );
}

// Função para calcular os detalhes de produção
function calcularDetalhesProducao() {
    const totais = {
        pedidosContados: 0,
        salgadosTotais: 0,
        docesTotais: 0,
        boloKgTotal: 0,
        outrosTotais: 0,
        salgadosPorTipo: {},
        docesPorTipo: {},
        bolosDetalhes: {},
        outrosPorTipo: {}
    };

    if (!inicioContagemTimestamp) {
        return totais;
    }

    const inicioMs = new Date(inicioContagemTimestamp).getTime();
    if (isNaN(inicioMs)) {
        return totais;
    }

    // Filtrar pedidos feitos a partir do início da contagem
    const pedidosFiltrados = pedidos.filter(pedido => {
        if (!pedido.dataCriacao) return false;
        const criacaoMs = new Date(pedido.dataCriacao).getTime();
        return !isNaN(criacaoMs) && criacaoMs >= inicioMs;
    });

    totais.pedidosContados = pedidosFiltrados.length;

    const adicionarSalgado = (nome, qty) => {
        if (!qty || qty <= 0) return;
        const chave = normalizarNomeProduto(nome);
        totais.salgadosTotais += qty;
        totais.salgadosPorTipo[chave] = (totais.salgadosPorTipo[chave] || 0) + qty;
    };

    const adicionarDoce = (nome, qty) => {
        if (!qty || qty <= 0) return;
        const chave = normalizarNomeProduto(nome);
        totais.docesTotais += qty;
        totais.docesPorTipo[chave] = (totais.docesPorTipo[chave] || 0) + qty;
    };

    const adicionarBolo = (label, kg) => {
        if (!kg || kg <= 0) return;
        totais.boloKgTotal += kg;
        totais.bolosDetalhes[label] = (totais.bolosDetalhes[label] || 0) + kg;
    };

    for (const pedido of pedidosFiltrados) {
        const itens = Array.isArray(pedido.produtos) ? pedido.produtos : [];
        for (const item of itens) {
            const produtoInfo = produtos.find(p => p.id === item.id);

            // Tratar Kits Festas
            if (item.isKit && item.kitDetalhes) {
                const kit = kitsFestas[item.kitDetalhes.tamanho];
                if (!kit) continue;

                const qtyKit = item.quantidade || 1;

                // Salgados do kit (escolha do cliente vs sortidos)
                let salgadosKit = [];
                if (
                    item.kitDetalhes.tipoSalgados === 'escolha' &&
                    Array.isArray(item.kitDetalhes.salgadosEscolhidos) &&
                    item.kitDetalhes.salgadosEscolhidos.length > 0
                ) {
                    const customMap = item.kitDetalhes.quantidadesCustom || {};
                    const totalCustom = item.kitDetalhes.salgadosEscolhidos.reduce(
                        (sum, s) => sum + (parseInt(customMap[s]) || 0),
                        0
                    );

                    if (totalCustom === kit.salgados) {
                        salgadosKit = item.kitDetalhes.salgadosEscolhidos
                            .map(s => ({
                                tipo: s,
                                quantidade: (parseInt(customMap[s]) || 0) * qtyKit
                            }))
                            .filter(s => s.quantidade > 0);
                    } else {
                        salgadosKit = calcularDistribuicaoSalgados(
                            kit.salgados,
                            item.kitDetalhes.salgadosEscolhidos
                        ).map(s => ({
                            tipo: s.tipo,
                            quantidade: s.quantidade * qtyKit
                        }));
                    }
                } else {
                    salgadosKit = distribuirKitSalgados(kit.salgados * qtyKit);
                }

                for (const salgado of salgadosKit) {
                    adicionarSalgado(salgado.tipo, salgado.quantidade);
                }

                // Doces do kit (42un por caixa)
                const docesKit = distribuirKitDoces(kit.doces * qtyKit, kit.caixasDoces * qtyKit);
                for (const doce of docesKit) {
                    adicionarDoce(doce.tipo, doce.quantidade);
                }

                // Bolo do kit
                const boloKg = parseFloat(kit.bolo.replace('kg', '').replace(',', '.'));
                if (!isNaN(boloKg) && boloKg > 0) {
                    const saborTexto = item.kitDetalhes.sabor ? item.kitDetalhes.sabor : 'Sem sabor';
                    adicionarBolo(`Kit ${kit.pessoas}p - ${saborTexto}`, boloKg * qtyKit);
                }
                continue;
            }

            const categoria = item.categoria || (produtoInfo && produtoInfo.categoria) || 'Outros';
            const nomeProduto = item.nome || (produtoInfo && produtoInfo.nome) || '';
            const nomeLower = nomeProduto.toLowerCase().trim();
            const quantidade = Number(item.quantidade) || 0;
            if (quantidade <= 0) continue;

            // Salgado Mix (vendido por unidade)
            if (nomeLower === 'salgado mix') {
                const salgadosDistribuidos = distribuirSalgadoMix(quantidade);
                for (const salgado of salgadosDistribuidos) {
                    adicionarSalgado(salgado.tipo, salgado.quantidade);
                }
                continue;
            }

            // Doce Mix avulso (vendido por unidade)
            if (nomeLower === 'doce mix') {
                const docesDistribuidos = quantidade % 42 === 0
                    ? distribuirDoceMix42(quantidade)
                    : distribuirDoceMix100(quantidade);
                for (const doce of docesDistribuidos) {
                    adicionarDoce(doce.tipo, doce.quantidade);
                }
                continue;
            }

            // Caixa Doce Mix 100un (vendido por caixa de 100 unidades)
            if (nomeLower === 'caixa doce mix 100un') {
                const docesDistribuidos = distribuirDoceMix100(quantidade * 100);
                for (const doce of docesDistribuidos) {
                    adicionarDoce(doce.tipo, doce.quantidade);
                }
                continue;
            }

            // Caixa Doce Mix 42un (vendido por caixa de 42 unidades)
            if (nomeLower === 'caixa doce mix 42un') {
                const docesDistribuidos = distribuirDoceMix42(quantidade * 42);
                for (const doce of docesDistribuidos) {
                    adicionarDoce(doce.tipo, doce.quantidade);
                }
                continue;
            }

            // Bolo avulso (contabilizado em KG)
            if (nomeLower === 'bolo') {
                const labelBolo = item.descricaoBolo && item.descricaoBolo.trim()
                    ? `Bolo - ${item.descricaoBolo.trim()}`
                    : 'Bolo (sem sabor)';
                adicionarBolo(labelBolo, quantidade);
                continue;
            }

            // DIVERSOS ou categorias customizadas
            if (nomeProduto === 'DIVERSOS' || categoria === 'Diversos' || (categoria !== 'Salgados' && categoria !== 'Doces')) {
                const nomeOutros = (item.nomePersonalizado || nomeProduto || 'Item diverso').trim();
                totais.outrosTotais += quantidade;
                totais.outrosPorTipo[nomeOutros] = (totais.outrosPorTipo[nomeOutros] || 0) + quantidade;
                continue;
            }

            if (categoria === 'Salgados') {
                adicionarSalgado(nomeProduto, quantidade);
            } else if (categoria === 'Doces') {
                adicionarDoce(nomeProduto, quantidade);
            }
        }
    }

    // Evitar imprecisão de ponto flutuante em somas de KG
    totais.boloKgTotal = Math.round(totais.boloKgTotal * 100) / 100;
    for (const chave of Object.keys(totais.bolosDetalhes)) {
        totais.bolosDetalhes[chave] = Math.round(totais.bolosDetalhes[chave] * 100) / 100;
    }

    return totais;
}

// Função para abrir a aba dedicada de Produção do Dia
function abrirModalDetalhes() {
    const tabProducao = document.getElementById('tabProducao');
    if (tabProducao) {
        tabProducao.click();
    } else {
        atualizarAbaProducao();
    }
}

function formatarKgBolo(kg) {
    return (Number(kg) || 0).toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

// Função auxiliar para exibir os detalhes de produção na aba Produção do Dia
function exibirDetalhesProducao(totais) {
    const detalhesConteudo = document.getElementById('detalhesConteudo');

    if (!detalhesConteudo) return;

    const renderizarLinhas = (entries, formatarValor = v => String(v)) => entries
        .sort((a, b) => b[1] - a[1])
        .map(([nome, valor]) => `
            <div class="producao-list-row">
                <span class="text-sm font-medium">${escaparHtml(nome)}</span>
                <span class="producao-qty-badge tabular-nums">${escaparHtml(formatarValor(valor))}</span>
            </div>
        `)
        .join('');

    const salgadosEntries = Object.entries(totais.salgadosPorTipo || {});
    const salgadosHtml = salgadosEntries.length > 0
        ? renderizarLinhas(salgadosEntries)
        : '<p class="text-sm text-gray-500 italic py-4 text-center">Nenhum salgado registrado nesta contagem</p>';

    const docesEntries = Object.entries(totais.docesPorTipo || {});
    const docesHtml = docesEntries.length > 0
        ? renderizarLinhas(docesEntries)
        : '<p class="text-sm text-gray-500 italic py-4 text-center">Nenhum doce registrado nesta contagem</p>';

    const bolosEntries = Object.entries(totais.bolosDetalhes || {});
    const bolosSecaoHtml = bolosEntries.length > 0 ? `
        <div class="lourdes-card p-5 sm:p-6">
            <div class="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-gray-200">
                <h4 class="font-semibold text-base flex items-center gap-2">
                    <i class="fas fa-birthday-cake text-pink-700"></i>
                    <span>Bolos por Sabor</span>
                </h4>
                <span class="producao-qty-badge tabular-nums">${escaparHtml(formatarKgBolo(totais.boloKgTotal))} kg</span>
            </div>
            <div>${renderizarLinhas(bolosEntries, kg => `${formatarKgBolo(kg)} kg`)}</div>
        </div>
    ` : '';

    const outrosEntries = Object.entries(totais.outrosPorTipo || {});
    const outrosSecaoHtml = outrosEntries.length > 0 ? `
        <div class="lourdes-card p-5 sm:p-6">
            <div class="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-gray-200">
                <h4 class="font-semibold text-base flex items-center gap-2">
                    <i class="fas fa-boxes text-pink-700"></i>
                    <span>Outros / Diversos</span>
                </h4>
                <span class="producao-qty-badge tabular-nums">${totais.outrosTotais} un</span>
            </div>
            <div>${renderizarLinhas(outrosEntries)}</div>
        </div>
    ` : '';

    detalhesConteudo.innerHTML = `
        <!-- Faixa de 4 KPIs -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="lourdes-card producao-kpi-card p-4 sm:p-5">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-xs font-medium text-gray-500 uppercase tracking-wider">Pedidos</span>
                    <span class="producao-kpi-icon"><i class="fas fa-receipt"></i></span>
                </div>
                <div class="text-2xl sm:text-3xl font-bold tabular-nums">${totais.pedidosContados}</div>
                <p class="text-xs text-gray-500 mt-1">Contabilizados hoje</p>
            </div>
            <div class="lourdes-card producao-kpi-card p-4 sm:p-5">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-xs font-medium text-gray-500 uppercase tracking-wider">Salgados</span>
                    <span class="producao-kpi-icon"><i class="fas fa-utensils"></i></span>
                </div>
                <div class="text-2xl sm:text-3xl font-bold tabular-nums">${totais.salgadosTotais} <span class="text-sm font-medium text-gray-500">un</span></div>
                <p class="text-xs text-gray-500 mt-1">${salgadosEntries.length} tipo(s) ativo(s)</p>
            </div>
            <div class="lourdes-card producao-kpi-card p-4 sm:p-5">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-xs font-medium text-gray-500 uppercase tracking-wider">Doces</span>
                    <span class="producao-kpi-icon"><i class="fas fa-cookie-bite"></i></span>
                </div>
                <div class="text-2xl sm:text-3xl font-bold tabular-nums">${totais.docesTotais} <span class="text-sm font-medium text-gray-500">un</span></div>
                <p class="text-xs text-gray-500 mt-1">${docesEntries.length} tipo(s) ativo(s)</p>
            </div>
            <div class="lourdes-card producao-kpi-card p-4 sm:p-5">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-xs font-medium text-gray-500 uppercase tracking-wider">Bolos</span>
                    <span class="producao-kpi-icon"><i class="fas fa-birthday-cake"></i></span>
                </div>
                <div class="text-2xl sm:text-3xl font-bold tabular-nums">${escaparHtml(formatarKgBolo(totais.boloKgTotal))} <span class="text-sm font-medium text-gray-500">kg</span></div>
                <p class="text-xs text-gray-500 mt-1">${bolosEntries.length} sabor(es) ativo(s)</p>
            </div>
        </div>

        <!-- Detalhamento por Tipo -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="lourdes-card p-5 sm:p-6">
                <div class="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-gray-200">
                    <h4 class="font-semibold text-base flex items-center gap-2">
                        <i class="fas fa-utensils text-pink-700"></i>
                        <span>Salgados por Tipo</span>
                    </h4>
                    <span class="producao-qty-badge tabular-nums">${totais.salgadosTotais} un</span>
                </div>
                <div>${salgadosHtml}</div>
            </div>

            <div class="lourdes-card p-5 sm:p-6">
                <div class="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-gray-200">
                    <h4 class="font-semibold text-base flex items-center gap-2">
                        <i class="fas fa-cookie-bite text-pink-700"></i>
                        <span>Doces por Tipo</span>
                    </h4>
                    <span class="producao-qty-badge tabular-nums">${totais.docesTotais} un</span>
                </div>
                <div>${docesHtml}</div>
            </div>

            ${bolosSecaoHtml}
            ${outrosSecaoHtml}
        </div>
    `;
}

// Mantida por compatibilidade caso chamada externamente
function fecharModalDetalhes() {
    const modal = document.getElementById('modalDetalhes');

    if (modal) {
        modal.classList.remove('show');
    }
}

// Função para gerar o conteúdo do relatório em texto simples
function gerarConteudoRelatorioProducao() {
    if (!contagemAtiva || !inicioContagemTimestamp) {
        return "Contagem inativa\nAtive a contagem do dia para começar.";
    }

    // Calcular data de amanhã para o relatório
    const dataRelatorio = new Date();
    dataRelatorio.setDate(dataRelatorio.getDate() + 1);

    const totais = calcularDetalhesProducao();

    const secaoBolos = Object.keys(totais.bolosDetalhes).length > 0
        ? `\n🎂 Bolos por Sabor:\n${Object.entries(totais.bolosDetalhes)
            .sort((a, b) => b[1] - a[1])
            .map(([sabor, kg]) => `${sabor}: ${formatarKgBolo(kg)} kg`)
            .join('\n')}\n`
        : '';

    const secaoOutros = Object.keys(totais.outrosPorTipo).length > 0
        ? `\n📌 Outros / Diversos:\n${Object.entries(totais.outrosPorTipo)
            .sort((a, b) => b[1] - a[1])
            .map(([nome, qty]) => `${nome}: ${qty}`)
            .join('\n')}\n`
        : '';

    // Gerar conteúdo do relatório
    const conteudo = `RELATÓRIO DE PRODUÇÃO - SISTEMA CONFEITARIA LOURDES
Data: ${dataRelatorio.toLocaleDateString('pt-BR')}
Hora: ${new Date().toLocaleTimeString('pt-BR')}
==================================================

📊 RESUMO DE PRODUÇÃO
Pedidos Contados: ${totais.pedidosContados}
Salgados Totais: ${totais.salgadosTotais}
Doces Totais: ${totais.docesTotais}
KG Bolo: ${formatarKgBolo(totais.boloKgTotal)}

📦 Pedidos a Produzir:
Total de pedidos contabilizados: ${totais.pedidosContados}

🥟 Salgados por Tipo:
${Object.keys(totais.salgadosPorTipo).length > 0
    ? Object.entries(totais.salgadosPorTipo)
        .sort((a, b) => b[1] - a[1])
        .map(([nome, qty]) => `${nome}: ${qty}`)
        .join('\n')
    : 'Nenhum salgado registrado'
}

🍬 Doces por Tipo:
${Object.keys(totais.docesPorTipo).length > 0
    ? Object.entries(totais.docesPorTipo)
        .sort((a, b) => b[1] - a[1])
        .map(([nome, qty]) => `${nome}: ${qty}`)
        .join('\n')
    : 'Nenhum doce registrado'}${secaoBolos}${secaoOutros}
`;

    return conteudo;
}

// Função para baixar o relatório de produção
function baixarRelatorioProducao() {
    if (!contagemAtiva || !inicioContagemTimestamp) {
        showNotification('Erro!', 'Ative a contagem do dia para gerar o relatório.', 'error');
        return;
    }

    const conteudo = gerarConteudoRelatorioProducao();
    const blob = new Blob([conteudo], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const hoje = new Date();
    const dataFormatada = hoje.toLocaleDateString('pt-BR').replace(/\//g, '-');
    const horaFormatada = hoje.toLocaleTimeString('pt-BR').replace(/:/g, '-');
    const nomeArquivo = `Relatorio_Producao_${dataFormatada}_${horaFormatada}.txt`;

    // Criar link de download
    const link = document.createElement('a');
    link.href = url;
    link.download = nomeArquivo;

    // Adicionar ao documento, clicar e remover
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    showNotification('Sucesso!', `Relatório baixado como ${nomeArquivo}`, 'success');
}

// Função para copiar o relatório de produção para a área de transferência
async function copiarRelatorioProducao() {
    if (!contagemAtiva || !inicioContagemTimestamp) {
        showNotification('Erro!', 'Ative a contagem do dia para gerar o relatório.', 'error');
        return;
    }

    const conteudo = gerarConteudoRelatorioProducao();

    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(conteudo);
            showNotification('Sucesso!', 'Relatório copiado para a área de transferência', 'success');
            return;
        }
        throw new Error('Clipboard API indisponível');
    } catch (err) {
        try {
            const textarea = document.createElement('textarea');
            textarea.value = conteudo;
            textarea.setAttribute('readonly', '');
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            const copiado = document.execCommand('copy');
            document.body.removeChild(textarea);
            if (copiado) {
                showNotification('Sucesso!', 'Relatório copiado para a área de transferência', 'success');
                return;
            }
        } catch (fallbackErr) {
            console.error('Falha no fallback de cópia: ', fallbackErr);
        }
        showNotification('Erro!', 'Falha ao copiar para a área de transferência', 'error');
        console.error('Falha ao copiar: ', err);
    }
}

function escaparHtml(texto) {
    return String(texto ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function gerarHtmlRelatorioImpressao() {
    const dataRelatorio = new Date();
    dataRelatorio.setDate(dataRelatorio.getDate() + 1);
    const totais = calcularDetalhesProducao();

    const montarLinhas = (obj, vazioTexto, formatarValor = v => String(v)) => {
        const entries = Object.entries(obj || {}).sort((a, b) => b[1] - a[1]);
        if (entries.length === 0) {
            return `<div class="relatorio-linha"><span>${escaparHtml(vazioTexto)}</span></div>`;
        }
        return entries
            .map(([nome, valor]) => `<div class="relatorio-linha"><span>${escaparHtml(nome)}</span><span>${escaparHtml(formatarValor(valor))}</span></div>`)
            .join('');
    };

    const secaoBolos = Object.keys(totais.bolosDetalhes).length > 0 ? `
        <div class="relatorio-secao">
            <div class="relatorio-secao-titulo">BOLOS POR SABOR</div>
            ${montarLinhas(totais.bolosDetalhes, '', kg => `${formatarKgBolo(kg)} kg`)}
        </div>
    ` : '';

    const secaoOutros = Object.keys(totais.outrosPorTipo).length > 0 ? `
        <div class="relatorio-secao">
            <div class="relatorio-secao-titulo">OUTROS / DIVERSOS</div>
            ${montarLinhas(totais.outrosPorTipo, '')}
        </div>
    ` : '';

    return `
        <div class="relatorio-titulo">RELATORIO DE PRODUCAO</div>
        <div class="relatorio-meta">
            <div class="relatorio-linha"><span>DATA:</span><span>${escaparHtml(dataRelatorio.toLocaleDateString('pt-BR'))}</span></div>
            <div class="relatorio-linha"><span>HORA:</span><span>${escaparHtml(new Date().toLocaleTimeString('pt-BR'))}</span></div>
        </div>
        <div class="relatorio-secao">
            <div class="relatorio-secao-titulo">RESUMO</div>
            <div class="relatorio-linha"><span>PEDIDOS:</span><span>${totais.pedidosContados}</span></div>
            <div class="relatorio-linha"><span>SALGADOS:</span><span>${totais.salgadosTotais}</span></div>
            <div class="relatorio-linha"><span>DOCES:</span><span>${totais.docesTotais}</span></div>
            <div class="relatorio-linha"><span>KG BOLO:</span><span>${escaparHtml(formatarKgBolo(totais.boloKgTotal))}</span></div>
        </div>
        <div class="relatorio-secao">
            <div class="relatorio-secao-titulo">SALGADOS POR TIPO</div>
            ${montarLinhas(totais.salgadosPorTipo, 'NENHUM SALGADO')}
        </div>
        <div class="relatorio-secao">
            <div class="relatorio-secao-titulo">DOCES POR TIPO</div>
            ${montarLinhas(totais.docesPorTipo, 'NENHUM DOCE')}
        </div>
        ${secaoBolos}
        ${secaoOutros}
    `;
}

// Função para imprimir o relatório de produção com as mesmas dimensões da comanda
function imprimirRelatorioProducao() {
    if (!contagemAtiva || !inicioContagemTimestamp) {
        showNotification('Erro!', 'Ative a contagem do dia para imprimir o relatório.', 'error');
        return;
    }

    const container = document.getElementById('relatorioImpressao');
    if (!container) {
        showNotification('Erro!', 'Área de impressão do relatório não encontrada.', 'error');
        return;
    }

    container.innerHTML = gerarHtmlRelatorioImpressao();
    document.body.classList.add('printing-relatorio');

    const limpar = () => {
        document.body.classList.remove('printing-relatorio');
    };

    if (typeof window.addEventListener === 'function') {
        window.addEventListener('afterprint', limpar, { once: true });
    }

    try {
        window.print();
    } finally {
        setTimeout(limpar, 500);
    }
}
