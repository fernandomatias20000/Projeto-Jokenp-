// --- MAPEAMENTO DE ELEMENTOS (DOM) ---

// Seleciona o elemento que mostra o texto do resultado (Ganhou, Perdeu, Empatou)
const result = document.querySelector('.result');

// Seleciona os elementos onde aparecem os números do placar na tela
const HumanScore = document.querySelector('#human-score')
const MachineScore = document.querySelector('#machine-score')

// Seleciona os locais onde os emojis (👊, 🖐️, ✌️) são exibidos durante o duelo
const userDisplay = document.querySelector('#user-display');
const alexaDisplay = document.querySelector('#alexa-display');

// Seleciona todos os botões que estão dentro da div com a classe .buttons
const buttonAlls = document.querySelectorAll('.buttons button');


// --- VARIÁVEIS E CONFIGURAÇÕES ---

// Variáveis que guardam a pontuação numérica (começam em 0)
let humanScoreNumber = 0
let machineScoreNumber = 0

// Objeto que serve como "tradutor" de texto para o emoji correspondente
const emojiMap = {
    rock: '👊',
    paper: '🖐️',
    scissors: '✌️'
};


// --- FUNÇÕES DE SUPORTE (ESTADO DO JOGO) ---

// Função que desativa os botões (deixa eles "cinzas" e sem clique)
const disableButtons = () => {
    buttonAlls.forEach(btn => {
        btn.disabled = true;
    });
};

// Função que ativa os botões novamente
const enableButtons = () => {
    buttonAlls.forEach(btn => {
        btn.disabled = false;
    });
};

// Função que limpa o jogo para uma nova partida
const resetGame = () => {
    humanScoreNumber = 0
    machineScoreNumber = 0
    HumanScore.innerHTML = 0
    MachineScore.innerHTML = 0
    userDisplay.innerHTML = "?";
    alexaDisplay.innerHTML = "?";
    result.innerHTML = "";
    // Faz a imagem de fundo original voltar ao normal
    document.body.style.background = "url('https://picsum.photos/1600/900')";
}


// --- LÓGICA DE JOGADA ---

// Função que faz a Alexa escolher um item aleatório do Array
const playMachine = () => {
    const choices = ['rock', 'paper', 'scissors'];
    // Sorteia um número entre 0 e 2 para escolher uma posição no Array acima
    const randomNumber = Math.floor(Math.random() * 3);

    return choices[randomNumber]
}

// Função disparada pelo clique no botão (passa a escolha do humano)
const playHuman = (humanchoice) => {
    // Chama a função principal passando a sua escolha e gerando a da Alexa
    playTheGame(humanchoice, playMachine())
}


// --- CORAÇÃO DO JOGO (REGRAS E VITÓRIA) ---

// Função principal que contém a lógica de quem ganha de quem
const playTheGame = (human, machine) => {

    // Troca o ponto de interrogação pelo emoji correspondente à escolha feita
    userDisplay.innerHTML = emojiMap[human];
    alexaDisplay.innerHTML = emojiMap[machine];

    // Mostra no console do navegador o que cada um escolheu (para teste)
    console.log(' Humano:', human + ' Maquina: ' + machine);

    // LOGICA DO JOGO:
    if (human === machine) {
        result.innerHTML = "Deu empate!"
    }

    else if ((human === 'paper' && machine === 'rock') ||
        (human === 'rock' && machine === 'scissors') ||
        (human === 'scissors' && machine === 'paper')
    ) {
        // Se a condição acima for verdadeira, o humano ganha um ponto
        humanScoreNumber++
        HumanScore.innerHTML = humanScoreNumber // Atualiza o número na tela
        result.innerHTML = "Você ganhou!"
    }
    else {
        // Caso contrário, a Alexa ganha um ponto
        machineScoreNumber++
        MachineScore.innerHTML = machineScoreNumber // Atualiza o número na tela
        result.innerHTML = "Você perdeu para a Alexa!"
    }

    // Chama a função que verifica se alguém chegou a 3 pontos após a rodada
    checkWinner()
}

// Função que monitora se o placar chegou no limite (Melhor de 3)
let checkWinner = () => {
    if (humanScoreNumber === 3) {
        result.innerHTML = "Você é o Grande Campeão! 🏆";
        document.body.style.background = "#2ecc71"; // Fundo fica Verde
        disableButtons(); // Trava os botões
        setTimeout(() => {
            resetGame();    // Espera 3 segundos e reseta tudo
            enableButtons(); // Destrava os botões
        }, 3000);
    }
    else if (machineScoreNumber === 3) {
        result.innerHTML = "A Alexa é a Grande Campeã! 🤖";
        document.body.style.background = "#e74c3c"; // Fundo fica Vermelho
        disableButtons(); // Trava os botões
        setTimeout(() => {
            resetGame();    // Espera 3 segundos e reseta tudo
            enableButtons(); // Destrava os botões
        }, 3000);
    }
}
/* Lógica de referência: papel ganha de pedra, pedra de tesoura e tesoura de papel 
*/