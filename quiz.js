const enunciado = document.querySelector("#enunciado");
const alternativa1 = document.querySelector("#alternativa1");
const alternativa2 = document.querySelector("#alternativa2");
const alternativa3 = document.querySelector("#alternativa3");
const alternativa4 = document.querySelector("#alternativa4");
const btnHome = document.querySelector("#voltarhome");

let cadastro = JSON.parse(localStorage.getItem("usuarios")) || [];
let usuarioLogado = JSON.parse(localStorage.getItem("usuariologado"));

const perguntas = [
    { pergunta: "como se chama a menininha humana que aparece no filme?", alternativas: ["baa", "bee", "boo", "bii"], resposta: 2 },
    { pergunta: "qual e o nome do vilão da saga harry potter?", alternativas: ["valmort", "milord", "seu jorge", "valdemort"], resposta: 3 },
    { pergunta: "qual o nome do personagem principal de relampago Mcqueen?", alternativas: ["mate", "Mcqueen", "Luigi", "Guido"], resposta: 1 },
    { pergunta: "a criatura a coisa de IT A COISA, aparece  a cada quantos anos?", alternativas: ["25", "15", "35", "27"], resposta: 3 }
];

let perguntaAtual = 0;
let pontos = 0;

if (!usuarioLogado) {
    window.location.href = "home.html";
}

btnHome.addEventListener("click", function () {
    window.location.href = "home.html";
});

function carregarPergunta() {
    enunciado.textContent = perguntas[perguntaAtual].pergunta;
    alternativa1.textContent = perguntas[perguntaAtual].alternativas[0];
    alternativa2.textContent = perguntas[perguntaAtual].alternativas[1];
    alternativa3.textContent = perguntas[perguntaAtual].alternativas[2];
    alternativa4.textContent = perguntas[perguntaAtual].alternativas[3];
}

alternativa1.addEventListener("click", function () { verificarResposta(0); });
alternativa2.addEventListener("click", function () { verificarResposta(1); });
alternativa3.addEventListener("click", function () { verificarResposta(2); });
alternativa4.addEventListener("click", function () { verificarResposta(3); });

function verificarResposta(alternativaSelecionada) {
    if (alternativaSelecionada == perguntas[perguntaAtual].resposta) {
        alert("Respondeu certo");
        pontos++;
    } else {
        alert("Respondeu errado");
    }

    if (perguntaAtual < perguntas.length - 1) {
        perguntaAtual++;
        carregarPergunta();
    } else {
        alternativa1.style.display = "none";
        alternativa2.style.display = "none";
        alternativa3.style.display = "none";
        alternativa4.style.display = "none";
        enunciado.innerHTML = `Pontos: ${pontos} de ${perguntas.length} pontos`;
        alert("Acabou o Quizz");
    }

    if (usuarioLogado && cadastro.length > 0) {
        const existe = cadastro.find(function (usuario) {
            return usuario.email === usuarioLogado.email;
        });
        if (existe) {
            existe.pontuacao = pontos;
        }
    }

    localStorage.setItem("usuarios", JSON.stringify(cadastro));
}

// Inicializa a primeira pergunta ao carregar o quiz
carregarPergunta();