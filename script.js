const elementoTexto = document.querySelector('.txt-dinamico');

const palavras = ["CORPO", "SHAPE", "POTENCIAL", "FÍSICO"];

let indicePalavra = 0; // Começa na primeira palavra da lista ("REAL")
let indiceLetra = 0;   // Começa na primeira letra da palavra
let apagando = false;  // Controla se o script está digitando ou apagando

function efeitoDigitacao() {
    const palavraAtual = palavras[indicePalavra];
// Se 'apagando' for falso, ele aumenta o número de letras. Se for verdadeiro, diminui.
    if (!apagando) {
        // Corta a palavra do início até a letra atual e exibe na tela
        elementoTexto.textContent = palavraAtual.substring(0, indiceLetra + 1);
        indiceLetra++; // Avança para a próxima letra
    } else {
        // Corta tirando uma letra da tela
        elementoTexto.textContent = palavraAtual.substring(0, indiceLetra - 1);
        indiceLetra--; // Volta uma letra
    }

    // VELOCIDADE DA ANIMAÇÃO
    let velocidade = 150; // Velocidade padrão para digitar (em milissegundos)

    if (apagando) {
        velocidade = 75; // Apaga mais rápido do que digita
    }

    // LOGICA DE MUDANÇA DE ESTADO
    // Se terminou de digitar a palavra inteira
    if (!apagando && indiceLetra === palavraAtual.length) {
        velocidade = 2000; // Faz uma pausa de 2 segundos com a palavra cheia na tela
        apagando = true;   // Muda o estado para começar a apagar
    } 
    // Se terminou de apagar a palavra inteira
    else if (apagando && indiceLetra === 0) {
        apagando = false;  // Muda o estado para voltar a digitar
        indicePalavra++;   // Passa para a próxima palavra da lista
        
        // Se chegou ao fim da lista de palavras, volta para a primeira
        if (indicePalavra === palavras.length) {
            indicePalavra = 0;
        }
    }

    // Executa a própria função novamente após o tempo determinado na variável 'velocidade'
    setTimeout(efeitoDigitacao, velocidade);
}

efeitoDigitacao();

// 1. Selecionamos todos os cards de dores que criamos no HTML
const cardsDores = document.querySelectorAll('.card-dor');

// 2. Criamos o "Observador" que vai monitorar a tela
const observador = new IntersectionObserver((entradas, observador) => {
    entradas.forEach(entrada => {
        // Se o elemento entrou na área visível da tela
        if (entrada.isIntersecting) {
            // Adiciona a classe CSS que torna o card visível e faz ele subir
            entrada.target.classList.add('visivel');
            
            // Já que o card apareceu, mandamos o JS parar de observar ele (ganho de performance)
            observador.unobserve(entrada.target);
        }
    });
}, {
    // Configurações do observador
    threshold: 0.15 // O efeito ativa quando 15% do card estiver aparecendo na tela
});

// 3. Mandamos o observador vigiar cada um dos nossos cards
cardsDores.forEach(card => {
    observador.observe(card);
});

// ==========================================================================
// CONTADORES ANIMADOS (EFETIO DE NÚMEROS SUBINDO)
// ==========================================================================

function iniciarContador(elemento) {
    // 1. Pega o número final que guardamos no 'data-alvo' do HTML
    const alvo = parseInt(elemento.getAttribute('data-alvo'));
    let numeroAtual = 0;
    
    // 2. Define a velocidade (quanto menor o divisor, mais rápido sobe)
    const incremento = alvo / 50; 
    
    const atualizarNumero = () => {
        numeroAtual += incremento;
        
        // Se ainda não chegou no alvo, continua subindo
        if (numeroAtual < alvo) {
            // Arredonda o número para não mostrar casas decimais quebradas
            elemento.innerText = Math.ceil(numeroAtual);
            
            // Adiciona o prefixo ou sufixo dependendo do card
            if (alvo === 120) elemento.innerText = `+${Math.ceil(numeroAtual)}`;
            if (alvo === 5) elemento.innerText = `+${Math.ceil(numeroAtual)}`;
            if (alvo === 98) elemento.innerText = `${Math.ceil(numeroAtual)}%`;
            
            // Chama a função novamente bem rápido (efeito de transição)
            setTimeout(atualizarNumero, 20);
        } else {
            // Garante que o número termine exatamente no valor final correto
            if (alvo === 120 || alvo === 5) {
                elemento.innerText = `+${alvo}`;
            } else if (alvo === 98) {
                elemento.innerText = `${alvo}%`;
            }
        }
    };

    atualizarNumero();
}

// 3. Criando o Observer para disparar a contagem apenas no Scroll
const numerosAnimados = document.querySelectorAll('.numero-animado');

const observadorNumeros = new IntersectionObserver((entradas, observador) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            // Dispara a função de contar para o número que entrou na tela
            iniciarContador(entrada.target);
            // Para de observar para não rodar a animação de novo caso o usuário suba a página
            observador.unobserve(entrada.target);
        }
    });
}, {
    threshold: 0.5 // Só ativa quando metade do bloco dos números estiver visível
});

// Começa a vigiar cada um dos números
numerosAnimados.forEach(numero => observadorNumeros.observe(numero));


// ==========================================================================
// CARROSSEL DE DEPOIMENTOS (MOBILE)
// ==========================================================================

const trilho = document.getElementById('trilho');
const btnAnt = document.getElementById('btn-ant');
const btnProx = document.getElementById('btn-prox');

let indiceAtual = 0;
const totalCards = 3; // Temos 3 depoimentos

function atualizarCarrossel() {
    // Calcula quantos % o trilho deve deslizar para o lado
    const deslocamento = indiceAtual * -100;
    trilho.style.transform = `translateX(${deslocamento}%)`;
}

// Botão Próximo
btnProx.addEventListener('click', () => {
    if (indiceAtual < totalCards - 1) {
        indiceAtual++;
    } else {
        indiceAtual = 0; // Volta para o primeiro se chegar no fim
    }
    atualizarCarrossel();
});

// Botão Anterior
btnAnt.addEventListener('click', () => {
    if (indiceAtual > 0) {
        indiceAtual--;
    } else {
        indiceAtual = totalCards - 1; // Vai para o último se clicar voltando do primeiro
    }
    atualizarCarrossel();
});
// ==========================================================================
// INTERRUPTOR DE PLANOS (MENSAL VS COMBO)
// ==========================================================================

const checkboxPlanos = document.getElementById('switch-planos');
const labelMensal = document.getElementById('label-mensal');
const labelCombo = document.getElementById('label-combo');

// Selecionamos todos os elementos de texto que vão mudar
const precos = document.querySelectorAll('.preco');
const periodoFoco = document.getElementById('periodo-foco');
const periodoElite = document.getElementById('periodo-elite');

checkboxPlanos.addEventListener('change', () => {
    // 1. Aplica um efeito de sumir rápido nos números antes de trocar
    precos.forEach(preco => preco.style.opacity = '0');

    setTimeout(() => {
        if (checkboxPlanos.checked) {
            // Se o switch foi ativado (Modo Combo)
            labelCombo.classList.add('ativo');
            labelMensal.classList.remove('ativo');

            // Troca os valores lendo o atributo 'data-combo'
            precos.forEach(preco => preco.innerText = preco.getAttribute('data-combo'));
            
            // Muda a legenda do período para deixar claro o pacote
            if(periodoFoco) periodoFoco.innerText = '/mês no Plano Trimestral';
            if(periodoElite) periodoElite.innerText = '/mês no Plano Trimestral';
        } else {
            // Se voltou para o Modo Mensal normal
            labelMensal.classList.add('ativo');
            labelCombo.classList.remove('remove');
            labelCombo.classList.remove('ativo');

            // Troca os valores de volta lendo o 'data-mensal'
            precos.forEach(preco => preco.innerText = preco.getAttribute('data-mensal'));
            
            if(periodoFoco) periodoFoco.innerText = '/mês';
            if(periodoElite) periodoElite.innerText = '/mês';
        }

        // 2. Devolve a opacidade para os novos números aparecerem suavemente
        precos.forEach(preco => preco.style.opacity = '1');
    }, 200); // 200 milissegundos é o tempo perfeito para a piscada de transição
});
// ==========================================================================
// CONTADOR REGRESSIVO PERSISTENTE E LOCALIZAÇÃO AUTOMÁTICA
// ==========================================================================

// 1. Atualiza o título com o mês atual e a cidade automaticamente
function configurarTextoUrgencia() {
    const titulo = document.getElementById('titulo-urgencia');
    const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    
    const dataAtual = new Date();
    const mesAtual = meses[dataAtual.getMonth()];
    const cidade = "Mirandópolis"; // Definido para a região de atendimento
    
    titulo.innerText = `Vagas limitadas para novos alunos em ${mesAtual} na região de ${cidade}`;
}

// 2. Lógica do Cronômetro de 3 horas salvo no localStorage
function iniciarCronometro() {
    let tempoRestante;
    
    // Verifica se já existe uma marcação de fim no navegador do usuário
    const tempoFinalSalvo = localStorage.getItem('tempo_final_cta');
    const agora = new Date().getTime();

    if (tempoFinalSalvo && tempoFinalSalvo > agora) {
        // Se já tem um cronômetro rodando, calcula quanto falta
        tempoRestante = Math.floor((tempoFinalSalvo - agora) / 1000);
    } else {
        // Se não tem ou expirou, define um novo ciclo de 3 horas (3 * 60 * 60 segundos)
        const tresHorasEmMilissegundos = 3 * 60 * 60 * 1000;
        const novoTempoFinal = agora + tresHorasEmMilissegundos;
        
        localStorage.setItem('tempo_final_cta', novoTempoFinal);
        tempoRestante = tresHorasEmMilissegundos / 1000;
    }

    const displayHoras = document.getElementById('horas');
    const displayMinutos = document.getElementById('minutos');
    const displaySegundos = document.getElementById('segundos');

    // Atualiza a tela a cada 1 segundo
    const intervalo = setInterval(() => {
        if (tempoRestante <= 0) {
            // Se zerar, reinicia um novo ciclo para manter o gatilho ativo para novos acessos
            localStorage.removeItem('tempo_final_cta');
            clearInterval(intervalo);
            iniciarCronometro();
            return;
        }

        tempoRestante--;

        // Cálculos matemáticos simples para converter segundos em H:M:S
        const hrs = Math.floor(tempoRestante / 3600);
        const mins = Math.floor((tempoRestante % 3600) / 60);
        const segs = Math.floor(tempoRestante % 60);

        // Injeta os valores na tela formatando com zero à esquerda se for menor que 10
        displayHoras.innerText = hrs < 10 ? '0' + hrs : hrs;
        displayMinutos.innerText = mins < 10 ? '0' + mins : mins;
        displaySegundos.innerText = segs < 10 ? '0' + segs : segs;

    }, 1000);
}

// Executa as funções assim que a página carrega
configurarTextoUrgencia();
iniciarCronometro();

// ==========================================================================
// BOTÃO FLUTUANTE DO WHATSAPP (APARECE APÓS O HERO)
// ==========================================================================

const botaoWhats = document.getElementById('whatsFlutuante');

window.addEventListener('scroll', () => {
    // Captura a altura exata da primeira tela (Hero Section)
    // Se o usuário rolou mais do que 400 pixels para baixo:
    if (window.scrollY > 400) {
        // Injeta a classe que ativa a opacidade e o efeito no CSS
        botaoWhats.classList.add('visivel');
    } else {
        // Remove caso ele volte para o topo da página
        botaoWhats.classList.remove('visivel');
    }
});