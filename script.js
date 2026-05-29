// --- Mapeamento do DOM ---
const painelAcesso = document.getElementById('painelAcesso');
const dashboard = document.getElementById('dashboard');
const inputNomeOperador = document.getElementById('nomeOperador');
const msgErro = document.getElementById('msgErro');
const nomeExibicao = document.getElementById('nomeExibicao');
const selectMaquinas = document.getElementById('listaMaquinas');
const statusMaquina = document.getElementById('statusMaquina');
const visorTemperatura = document.getElementById('visorTemperatura');

// --- Variáveis Globais (Desafio Extra) ---
let intervaloSensor;
let segundosEmPerigo = 0;

// --- 1. Portões Binários: Validação de Acesso ---
function iniciarAcesso() {
    const nome = inputNomeOperador.value.trim();
    validarAcesso(nome);
}

function validarAcesso(nome) {
    if (nome === "") {
        // Se vazio, exibe erro
        msgErro.innerText = "ACESSO NEGADO: Identificação obrigatória.";
    } else {
        // Se preenchido, limpa o erro e libera o painel
        msgErro.innerText = "";
        painelAcesso.classList.add('oculto');
        dashboard.classList.remove('oculto');
        nomeExibicao.innerText = nome;
        
        // Inicializa as rotinas do Dashboard
        gerarListaMaquinas();
        
        // Atualiza o sensor a cada 1000 milissegundos (1 segundo)
        intervaloSensor = setInterval(monitorarSensor, 1000);
    }
}

// --- 2. Automação de Interface: População Dinâmica ---
function gerarListaMaquinas() {
    const arrayMaquinas = ["Prensa 1", "Torno 2", "CNC 3", "Injetora 4", "Forno 5"];
    
    // Adiciona uma opção neutra padrão
    selectMaquinas.innerHTML = '<option value="">Selecione um equipamento...</option>';
    
    for (let i = 0; i < arrayMaquinas.length; i++) {
        const option = document.createElement('option');
        option.value = arrayMaquinas[i];
        option.innerText = arrayMaquinas[i];
        selectMaquinas.appendChild(option);
    }
}

// --- 3. Roteamento Direto: Status da Máquina ---
function atualizarStatus() {
    const maquinaSelecionada = selectMaquinas.value;
    if (maquinaSelecionada === "") {
        statusMaquina.innerText = "Status: Aguardando seleção...";
    } else {
        statusMaquina.innerText = "Status: " + verificarStatus(maquinaSelecionada);
    }
}

function verificarStatus(maquina) {
    switch (maquina) {
        case "Prensa 1":
            return "Em operação. Carga normal.";
        case "Torno 2":
            return "Manutenção necessária. Substituir broca.";
        case "CNC 3":
            return "Em operação. Calibração concluída.";
        case "Injetora 4":
            return "Desligada. Aguardando insumos.";
        case "Forno 5":
            return "Em pré-aquecimento.";
        default:
            return "Equipamento não reconhecido no sistema.";
    }
}

// --- 4. Manipulação Dinâmica e Cascata Lógica ---
function monitorarSensor() {
    // Simula uma temperatura aleatória entre 20 e 110 graus
    const temperatura = Math.floor(Math.random() * (110 - 20 + 1)) + 20;
    
    let mensagem = `${temperatura}°C - `;
    let classeCSS = "";
    
    // Cascata Lógica para Status e Cores
    if (temperatura < 50) {
        mensagem += "Normal";
        classeCSS = "normal";
    } else if (temperatura >= 50 && temperatura <= 80) {
        mensagem += "Alerta";
        classeCSS = "alerta";
    } else {
        mensagem += "PERIGO - SUPERAQUECIMENTO";
        classeCSS = "perigo";
    }
    
    // Atualiza texto e aplica a cor correspondente no DOM
    visorTemperatura.innerText = mensagem;
    visorTemperatura.className = `visor ${classeCSS}`;
    
    // Dispara a checagem do Desafio Extra
    verificarDesafioExtra(temperatura);
}

// --- 5. Desafio Extra: Botão/Gatilho de Emergência ---
function verificarDesafioExtra(temperatura) {
    if (temperatura > 95) {
        segundosEmPerigo++;
        
        // Se passar mais de 5 segundos seguidos (como o intervalo é 1s, contamos até 5)
        if (segundosEmPerigo >= 5) {
            clearInterval(intervaloSensor); // Para a atualização do sensor
            alert("PARADA DE EMERGÊNCIA ATIVADA!");
            
            // Bloqueia e atualiza a interface
            visorTemperatura.innerText = "SISTEMA BLOQUEADO (REINICIE A PÁGINA)";
            visorTemperatura.className = "visor perigo";
            selectMaquinas.disabled = true; // Impede o operador de mexer nas máquinas
        }
    } else {
        // Se a temperatura cair de 95 antes dos 5 segundos, reseta o contador
        segundosEmPerigo = 0;
    }
}