let currentStep = 0;
let totalSum = 0;

// Gera as 6 tabelas (bits 2^0 até 2^5) para cobrir até 60
const generateTables = () => {
    let tables = [];
    for (let i = 0; i < 6; i++) {
        let baseNum = Math.pow(2, i);
        let numbers = [];
        for (let j = 1; j <= 60; j++) {
            // Lógica bitwise para saber se o número pertence a esta tabela
            if ((j & baseNum) === baseNum) {
                numbers.push(j);
            }
        }
        tables.push({ base: baseNum, numbers: numbers });
    }
    return tables;
};

const tables = generateTables();

function renderTable() {
    const grid = document.getElementById('number-grid');
    const stepDisplay = document.getElementById('current-step');
    grid.innerHTML = '';
    stepDisplay.innerText = currentStep + 1;

    tables[currentStep].numbers.forEach(num => {
        const span = document.createElement('span');
        span.innerText = num;
        grid.appendChild(span);
    });
}

function handleAnswer(isPresent) {
    if (isPresent) {
        totalSum += tables[currentStep].base;
    }
    
    currentStep++;
    
    if (currentStep < tables.length) {
        renderTable();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById('game-area').classList.add('hidden');
    document.getElementById('footer-step').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');
    
    const resultDiv = document.getElementById('final-number');
    const loadingDiv = document.getElementById('loading');
    const title = document.getElementById('final-title');

    loadingDiv.classList.remove('hidden');

    // Timer de 2 segundos para o efeito de "leitura de mente"
    setTimeout(() => {
        loadingDiv.classList.add('hidden');
        resultDiv.classList.remove('hidden');
        resultDiv.classList.add('pop-in');
        title.innerText = "O número escolhido foi...";

        if (totalSum > 60 || totalSum === 0) {
            resultDiv.style.fontSize = "1.5rem";
            resultDiv.innerText = "Ops! Algo deu errado nas respostas.";
        } else {
            resultDiv.innerText = totalSum;
        }
    }, 2000);
}

function restartGame() {
    // Recarrega a página para limpar todos os estados
    location.reload();
}

// Iniciar
window.onload = renderTable;