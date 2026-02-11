// ============ DADOS INICIAIS ============
const COMPONENTES = [
    { id: '1', nome: 'Resistor 1kΩ', categoria: 'Resistores', quantidade: 100, descricao: '1/4W' },
    { id: '2', nome: 'Capacitor 10µF', categoria: 'Capacitores', quantidade: 50, descricao: 'Eletrolítico' },
    { id: '3', nome: 'LED Vermelho', categoria: 'LEDs', quantidade: 200, descricao: '5mm' },
    { id: '4', nome: 'Transistor 2N2222', categoria: 'Transistores', quantidade: 30, descricao: 'NPN' },
    { id: '5', nome: 'Diodo 1N4007', categoria: 'Diodos', quantidade: 80, descricao: 'Retificador' },
    { id: '6', nome: 'TRIAC BT136', categoria: 'TRIACs', quantidade: 15, descricao: '600V 4A' },
    { id: '7', nome: 'Optoacoplador PC817', categoria: 'Optoacopladores', quantidade: 25, descricao: 'Isolador' },
    { id: '8', nome: 'Multímetro Digital', categoria: 'Ferramentas', quantidade: 10, descricao: 'Profissional' },
];

// ============ ESTADO DA APLICAÇÃO ============
let appState = {
    usuarios: [], // Lista de contas criadas {nome, tipo, timestamp}
    senhas: [],   // Reservas
    componentes: [...COMPONENTES],
    proximaSenha: null,
    userType: null,
    userName: '',
    componentesSelecionados: {},
    historico: [],
    avisos: [],
    avisoEmEdicao: null,
    loginType: null
};

// ============ CONFIGURAÇÕES ============
const SENHA_ADMIN = 'admin123';

// ============ INICIALIZAÇÃO ============
document.addEventListener('DOMContentLoaded', () => {
    carregarDados();
    aplicarTemaSalvo();
});

// ============ CARREGAR/SALVAR DADOS ============
function carregarDados() {
    const usuarios = localStorage.getItem('usuarios');
    const senhas = localStorage.getItem('senhas');
    const componentes = localStorage.getItem('componentes');
    const historico = localStorage.getItem('historico');
    const avisos = localStorage.getItem('avisos');
    
    if (usuarios) appState.usuarios = JSON.parse(usuarios);
    if (senhas) appState.senhas = JSON.parse(senhas);
    if (componentes) appState.componentes = JSON.parse(componentes);
    if (historico) appState.historico = JSON.parse(historico);
    if (avisos) appState.avisos = JSON.parse(avisos);
}

function salvarDados() {
    localStorage.setItem('usuarios', JSON.stringify(appState.usuarios));
    localStorage.setItem('senhas', JSON.stringify(appState.senhas));
    localStorage.setItem('componentes', JSON.stringify(appState.componentes));
    localStorage.setItem('historico', JSON.stringify(appState.historico));
    localStorage.setItem('avisos', JSON.stringify(appState.avisos));
}

// ============ MODO ESCURO ============
function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    atualizarIconesTema(next);
}

function aplicarTemaSalvo() {
    const saved = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    atualizarIconesTema(saved);
}

function atualizarIconesTema(theme) {
    const toggles = document.querySelectorAll('.theme-toggle-login svg, .btn-theme-toggle svg');
    toggles.forEach(svg => {
        if (theme === 'dark') {
            svg.innerHTML = '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
        } else {
            svg.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
        }
    });
}

// ============ NAVEGAÇÃO DE LOGIN ============
function mostrarLogin(type) {
    appState.loginType = type;
    document.getElementById('telaSelecao').style.display = 'none';
    document.getElementById('telaLogin').style.display = 'flex';
    
    const title = document.getElementById('loginTitle');
    const subtitle = document.getElementById('loginSubtitle');
    const groupSenha = document.getElementById('groupSenha');
    const inputUser = document.getElementById('loginUser');
    
    inputUser.value = '';
    document.getElementById('loginPass').value = '';

    if (type === 'aluno') {
        title.textContent = 'Login Aluno';
        subtitle.textContent = 'Digite seu nome completo';
        groupSenha.style.display = 'none';
        inputUser.placeholder = 'Nome Completo';
    } else if (type === 'professor') {
        title.textContent = 'Login Professor';
        subtitle.textContent = 'Digite seu nome e qualquer senha';
        groupSenha.style.display = 'block';
        inputUser.placeholder = 'Nome do Professor';
    } else {
        title.textContent = 'Login Admin';
        subtitle.textContent = 'Acesso restrito';
        groupSenha.style.display = 'block';
        inputUser.placeholder = 'Usuário Admin';
    }
}

function voltarSelecao() {
    document.getElementById('telaSelecao').style.display = 'flex';
    document.getElementById('telaLogin').style.display = 'none';
}

function realizarLogin() {
    const user = document.getElementById('loginUser').value.trim();
    const pass = document.getElementById('loginPass').value;

    if (!user) {
        alert('Por favor, preencha o campo de usuário/nome.');
        return;
    }

    if (appState.loginType === 'admin') {
        if (pass === SENHA_ADMIN) {
            appState.userType = 'admin';
            appState.userName = 'Administrador';
            abrirPainelAdmin();
        } else {
            alert('Senha administrativa incorreta!');
        }
        return;
    }

    // Para Aluno e Professor, salvar a "conta" se não existir
    const existe = appState.usuarios.find(u => u.nome === user && u.tipo === appState.loginType);
    if (!existe) {
        appState.usuarios.push({
            nome: user,
            tipo: appState.loginType,
            timestamp: Date.now()
        });
        salvarDados();
    }

    appState.userType = appState.loginType;
    appState.userName = user;
    abrirApp(appState.loginType.charAt(0).toUpperCase() + appState.loginType.slice(1));
}

function abrirApp(tipo) {
    document.getElementById('telaLogin').style.display = 'none';
    document.getElementById('telaApp').style.display = 'block';
    document.getElementById('userType').textContent = `${tipo}: ${appState.userName}`;
    
    if (tipo === 'Professor') {
        document.getElementById('tabEstoque').style.display = 'flex';
        document.getElementById('tabHistorico').style.display = 'flex';
    } else {
        document.getElementById('tabEstoque').style.display = 'none';
        document.getElementById('tabHistorico').style.display = 'none';
    }
    
    renderizarComponentes();
    renderizarAvisosUsuario();
}

function abrirPainelAdmin() {
    document.getElementById('telaLogin').style.display = 'none';
    document.getElementById('telaAdmin').style.display = 'block';
    renderizarUsuarios();
    renderizarFilaAdmin();
    renderizarEstoqueAdmin();
    renderizarHistoricoMovimentacao();
}

function voltarLogin() {
    document.getElementById('telaSelecao').style.display = 'flex';
    document.getElementById('telaApp').style.display = 'none';
    document.getElementById('telaAdmin').style.display = 'none';
    appState.userType = null;
    appState.userName = '';
}

// ============ ABAS ============
function mudarAba(tab) {
    document.querySelectorAll('#telaApp .tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('#telaApp .tab-content').forEach(c => c.classList.remove('active'));
    document.querySelector(`#telaApp [data-tab="${tab}"]`).classList.add('active');
    document.getElementById(tab).classList.add('active');
    
    if (tab === 'avisos-usuario') renderizarAvisosUsuario();
    if (tab === 'minhas-reservas') renderizarMinhasReservas();
    if (tab === 'estoque') renderizarEstoque();
    if (tab === 'historico') renderizarHistorico();
}

function mudarAbaAdmin(tab) {
    document.querySelectorAll('#telaAdmin .tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('#telaAdmin .tab-content').forEach(c => c.classList.remove('active'));
    document.querySelector(`#telaAdmin [data-tab="${tab}"]`).classList.add('active');
    document.getElementById(tab).classList.add('active');
    
    if (tab === 'usuarios') renderizarUsuarios();
    if (tab === 'fila-admin') renderizarFilaAdmin();
    if (tab === 'estoque-admin') renderizarEstoqueAdmin();
    if (tab === 'historico-admin') renderizarHistoricoMovimentacao();
}

// ============ LÓGICA DE RESERVA ============
function renderizarComponentes() {
    const container = document.getElementById('componentesList');
    container.innerHTML = appState.componentes.map(comp => {
        const qtd = appState.componentesSelecionados[comp.id] || 0;
        return `
            <div class="componente-card-quantidade ${qtd > 0 ? 'selected' : ''}">
                <div class="componente-nome">${comp.nome}</div>
                <div class="componente-descricao">${comp.descricao}</div>
                <div class="componente-quantidade ${comp.quantidade === 0 ? 'indisponivel' : ''}">
                    ${comp.quantidade > 0 ? `${comp.quantidade} un.` : 'Esgotado'}
                </div>
                ${comp.quantidade > 0 ? `
                    <div class="quantidade-selector">
                        <button onclick="alterarQtd('${comp.id}', -1)">-</button>
                        <input type="number" value="${qtd}" readonly>
                        <button onclick="alterarQtd('${comp.id}', 1, ${comp.quantidade})">+</button>
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');
    renderizarSelecionados();
}

function alterarQtd(id, delta, max = 999) {
    const atual = appState.componentesSelecionados[id] || 0;
    const nova = Math.max(0, Math.min(max, atual + delta));
    if (nova === 0) delete appState.componentesSelecionados[id];
    else appState.componentesSelecionados[id] = nova;
    renderizarComponentes();
}

function renderizarSelecionados() {
    const box = document.getElementById('componentesSelecionadosBox');
    const display = document.getElementById('componentesSelecionadosDisplay');
    const ids = Object.keys(appState.componentesSelecionados);
    
    if (ids.length === 0) {
        box.style.display = 'none';
        return;
    }
    
    box.style.display = 'block';
    display.innerHTML = ids.map(id => {
        const comp = appState.componentes.find(c => c.id === id);
        return `<div class="componente-selecionado">${comp.nome} (x${appState.componentesSelecionados[id]})</div>`;
    }).join('');
}

function irPasso2() {
    document.getElementById('passo1').style.display = 'none';
    document.getElementById('passo2').style.display = 'block';
    const display = document.getElementById('componentesConfirmacao');
    display.innerHTML = Object.keys(appState.componentesSelecionados).map(id => {
        const comp = appState.componentes.find(c => c.id === id);
        return `<div>${comp.nome}: ${appState.componentesSelecionados[id]}</div>`;
    }).join('');
}

function voltarPasso1() {
    document.getElementById('passo1').style.display = 'block';
    document.getElementById('passo2').style.display = 'none';
}

function confirmarReserva() {
    const bancada = document.getElementById('bancadaAluno').value;
    if (!bancada) { alert('Informe a bancada!'); return; }
    
    const idReserva = 'RES-' + Math.floor(1000 + Math.random() * 9000);
    const compsReserva = Object.keys(appState.componentesSelecionados).map(id => {
        const comp = appState.componentes.find(c => c.id === id);
        comp.quantidade -= appState.componentesSelecionados[id];
        return { id, nome: comp.nome, quantidade: appState.componentesSelecionados[id] };
    });
    
    const novaSenha = {
        id: idReserva,
        nome: appState.userName,
        userType: appState.userType,
        bancada: bancada,
        componentes: compsReserva,
        status: 'aguardando',
        timestamp: Date.now()
    };
    
    appState.senhas.push(novaSenha);
    registrarMovimento('reserva', compsReserva, appState.userName, `Reserva ${idReserva}`);
    
    document.getElementById('passo2').style.display = 'none';
    document.getElementById('passo3').style.display = 'block';
    document.getElementById('senhaGerada').textContent = idReserva;
    
    appState.componentesSelecionados = {};
    salvarDados();
}

function novaReserva() {
    document.getElementById('passo3').style.display = 'none';
    document.getElementById('passo1').style.display = 'block';
    renderizarComponentes();
}

// ============ DEVOLUÇÃO PELO USUÁRIO ============
function devolverReserva(idReserva) {
    const index = appState.senhas.findIndex(s => s.id === idReserva);
    if (index === -1) return;
    
    const reserva = appState.senhas[index];
    
    // Devolver itens ao estoque
    reserva.componentes.forEach(item => {
        const comp = appState.componentes.find(c => c.id === item.id);
        if (comp) comp.quantidade += item.quantidade;
    });
    
    reserva.status = 'finalizado';
    registrarMovimento('devolucao', reserva.componentes, appState.userName, `Devolução da reserva ${idReserva}`);
    
    // Marcar avisos relacionados como cumpridos
    appState.avisos = appState.avisos.filter(a => !(a.aluno === appState.userName && a.reservaId === idReserva));
    
    salvarDados();
    renderizarMinhasReservas();
    renderizarAvisosUsuario();
    alert('Reserva devolvida com sucesso!');
}

// ============ AVISOS ============
function renderizarAvisosUsuario() {
    const container = document.getElementById('avisosUsuarioList');
    const meusAvisos = appState.avisos.filter(a => a.aluno === appState.userName);
    
    if (meusAvisos.length === 0) {
        container.innerHTML = '<p class="empty">Nenhum aviso para você no momento.</p>';
        return;
    }
    
    container.innerHTML = meusAvisos.map(a => `
        <div class="aviso-item">
            <div class="aviso-header">
                <span class="aviso-aluno">AVISO DE DEVOLUÇÃO</span>
                <span class="aviso-data">${new Date(a.timestamp).toLocaleTimeString()}</span>
            </div>
            <div class="aviso-mensagem">"${a.mensagem}"</div>
            <div class="aviso-componentes">
                ${a.componentes.map(c => `${c.nome} (x${c.quantidade})`).join(', ')}
            </div>
            <button class="btn btn-small btn-success" style="margin-top:10px;" onclick="devolverReserva('${a.reservaId}')">Cumprir e Devolver</button>
        </div>
    `).join('');
}

// ============ ADMIN ============
function renderizarUsuarios() {
    const container = document.getElementById('usuariosList');
    if (appState.usuarios.length === 0) {
        container.innerHTML = '<p class="empty">Nenhum usuário cadastrado.</p>';
        return;
    }

    // Professores primeiro
    const sorted = [...appState.usuarios].sort((a, b) => {
        if (a.tipo === 'professor' && b.tipo !== 'professor') return -1;
        if (a.tipo !== 'professor' && b.tipo === 'professor') return 1;
        return b.timestamp - a.timestamp;
    });
    
    container.innerHTML = sorted.map(u => `
        <div class="usuario-item">
            <div class="usuario-info">
                <div class="usuario-nome">
                    [${u.tipo.toUpperCase()}] ${u.nome}
                </div>
                <div class="usuario-pedidos">
                    Cadastrado em: ${new Date(u.timestamp).toLocaleDateString()}
                </div>
            </div>
            <button class="btn btn-small btn-danger" onclick="deletarUsuario('${u.nome}', '${u.tipo}')">Deletar</button>
        </div>
    `).join('');
}

function deletarUsuario(nome, tipo) {
    if (confirm(`Deseja realmente deletar o usuário ${nome}?`)) {
        appState.usuarios = appState.usuarios.filter(u => !(u.nome === nome && u.tipo === tipo));
        salvarDados();
        renderizarUsuarios();
    }
}

function renderizarFilaAdmin() {
    const aguardando = document.getElementById('filaAguardandoAdmin');
    const sendo = document.getElementById('sendoAtendidoAdmin');
    
    const listaAguardando = appState.senhas.filter(s => s.status === 'aguardando');
    aguardando.innerHTML = '<h3>Aguardando</h3>' + listaAguardando.map(s => `
        <div class="fila-item">
            <div># ${s.id} - ${s.nome} (Bancada ${s.bancada})</div>
            <button class="btn btn-small btn-primary" onclick="chamarProximo('${s.id}')">Chamar</button>
        </div>
    `).join('');
    
    if (appState.proximaSenha) {
        const s = appState.proximaSenha;
        sendo.innerHTML = `
            <div style="padding: 10px; border: 2px solid var(--primary); border-radius: 8px;">
                <strong>Atendendo: ${s.nome} (${s.id})</strong>
                <div style="margin-top: 10px;">
                    <button class="btn btn-small btn-warning" onclick="abrirModalAviso('${s.id}')">Avisar</button>
                    <button class="btn btn-small btn-success" onclick="finalizarAtendimento()">Finalizar</button>
                </div>
            </div>
        `;
    } else {
        sendo.innerHTML = '<p class="empty">Ninguém sendo atendido</p>';
    }
    
    renderizarAvisosAdmin();
}

function chamarProximo(id) {
    const s = appState.senhas.find(x => x.id === id);
    if (s) {
        s.status = 'chamado';
        appState.proximaSenha = s;
        salvarDados();
        renderizarFilaAdmin();
    }
}

function finalizarAtendimento() {
    if (appState.proximaSenha) {
        appState.proximaSenha.status = 'finalizado';
        appState.proximaSenha = null;
        salvarDados();
        renderizarFilaAdmin();
    }
}

function abrirModalAviso(id) {
    const s = appState.senhas.find(x => x.id === id);
    appState.avisoEmEdicao = s;
    document.getElementById('avisoAluno').value = s.nome;
    document.getElementById('modalAviso').style.display = 'flex';
}

function fecharModalAviso() {
    document.getElementById('modalAviso').style.display = 'none';
}

function enviarAviso() {
    const msg = document.getElementById('avisoMensagem').value;
    const s = appState.avisoEmEdicao;
    appState.avisos.push({
        aluno: s.nome,
        reservaId: s.id,
        mensagem: msg,
        componentes: s.componentes,
        timestamp: Date.now()
    });
    salvarDados();
    fecharModalAviso();
    renderizarFilaAdmin();
}

function renderizarAvisosAdmin() {
    const container = document.getElementById('avisosDevolucaoList');
    container.innerHTML = appState.avisos.map(a => `
        <div class="aviso-item">
            <strong>Para: ${a.aluno}</strong> - ${a.mensagem} (Reserva: ${a.reservaId})
        </div>
    `).join('');
}

// ============ HISTÓRICO MOVIMENTAÇÃO ============
function registrarMovimento(tipo, componentes, usuario, detalhes) {
    appState.historico.push({
        tipo, componentes, usuario, detalhes, timestamp: Date.now()
    });
    salvarDados();
}

function renderizarHistoricoMovimentacao() {
    const container = document.getElementById('historicoMovimentacaoList');
    if (appState.historico.length === 0) {
        container.innerHTML = '<p class="empty">Nenhum movimento registrado.</p>';
        return;
    }
    
    container.innerHTML = [...appState.historico].reverse().map(m => `
        <div class="movimento-item ${m.tipo}">
            <div class="movimento-header">
                <span class="movimento-tipo">${m.tipo.toUpperCase()}</span>
                <span class="movimento-tempo">${new Date(m.timestamp).toLocaleString()}</span>
            </div>
            <div class="movimento-detalhes">
                <strong>Usuário:</strong> ${m.usuario}<br>
                <strong>Detalhes:</strong> ${m.detalhes}<br>
                <strong>Itens:</strong> ${m.componentes.map(c => `${c.nome} (x${c.quantidade})`).join(', ')}
            </div>
        </div>
    `).join('');
}

// ============ OUTROS ============
function renderizarMinhasReservas() {
    const container = document.getElementById('minhasReservasList');
    const minhas = appState.senhas.filter(s => s.nome === appState.userName && s.status !== 'finalizado');
    if (minhas.length === 0) {
        container.innerHTML = '<p class="empty">Você não tem reservas ativas.</p>';
        return;
    }
    container.innerHTML = minhas.map(s => `
        <div class="reserva-item">
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong>${s.id}</strong>
                <span class="badge badge-${s.status}">${s.status}</span>
            </div>
            <div style="margin: 10px 0; font-size: 13px;">
                ${s.componentes.map(c => `${c.nome} (x${c.quantidade})`).join(', ')}
            </div>
            <button class="btn btn-small btn-success devolver-btn" onclick="devolverReserva('${s.id}')">Devolver Agora</button>
        </div>
    `).join('');
}

function renderizarEstoque() {
    const container = document.getElementById('estoqueList');
    container.innerHTML = appState.componentes.map(c => `
        <div class="estoque-item">
            <span>${c.nome}</span>
            <strong>${c.quantidade} un.</strong>
        </div>
    `).join('');
}

function renderizarEstoqueAdmin() {
    const container = document.getElementById('estoqueAdminList');
    container.innerHTML = appState.componentes.map(c => `
        <div class="estoque-item">
            <span>${c.nome}</span>
            <div style="display: flex; gap: 5px;">
                <button onclick="ajustarEstoque('${c.id}', -1)">-</button>
                <input type="number" value="${c.quantidade}" onchange="definirEstoque('${c.id}', this.value)" style="width: 60px; text-align: center;">
                <button onclick="ajustarEstoque('${c.id}', 1)">+</button>
            </div>
        </div>
    `).join('');
}

function ajustarEstoque(id, delta) {
    const c = appState.componentes.find(x => x.id === id);
    c.quantidade = Math.max(0, c.quantidade + delta);
    registrarMovimento('ajuste', [{nome: c.nome, quantidade: delta}], 'Admin', 'Ajuste manual');
    salvarDados();
    renderizarEstoqueAdmin();
}

function definirEstoque(id, val) {
    const c = appState.componentes.find(x => x.id === id);
    const diff = parseInt(val) - c.quantidade;
    c.quantidade = Math.max(0, parseInt(val));
    registrarMovimento('ajuste', [{nome: c.nome, quantidade: diff}], 'Admin', 'Definição manual');
    salvarDados();
    renderizarEstoqueAdmin();
}

function renderizarHistorico() {
    const container = document.getElementById('historicoAtendimentos');
    const lista = appState.senhas.filter(s => s.nome === appState.userName);
    if (lista.length === 0) {
        container.innerHTML = '<p class="empty">Nenhum histórico encontrado.</p>';
        return;
    }
    container.innerHTML = lista.map(s => `
        <div class="historico-item">
            <strong>${s.id}</strong> - ${new Date(s.timestamp).toLocaleDateString()}<br>
            Status: ${s.status}
        </div>
    `).join('');
}
