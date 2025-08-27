const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "quais os problemas que podem gerar a poluição",
        alternativas: [
            "desequilíbrio do clima, perda da biodiversidade, degradação da saúde humana e animal, etc",
            "aumenta a saúde animal e humana melhorando a qualidade do ar"
        ]
    },
    {
        enunciado: "a poluição do ar pode afetar a nossa saúde?",
        alternativas: [
            "Sim, ela pode causar doenças respiratórias e cardiovasculares.",
            "Não, o ar poluído não tem impacto significativo na saúde humana."
        ]
    },
     {
        enunciado: "Os plásticos jogados no mar prejudicam a vida marinha?",
        alternativas: [
            "Sim, eles causam a morte de muitos animais marinhos e afetam os ecossistemas",
            "Não, os plásticos no mar não têm grande impacto nos oceanos e animais"
        ]
    },
    {
        enunciado: "A poluição do solo pode afetar a produção de alimentos?",
        alternativas: [
            "Sim, pode tornar o solo infértil e comprometer a qualidade dos alimentos",
            "Não, a poluição do solo não interfere na agricultura ou produção de alimentos"
        ]
    },
    {
        enunciado: "O desmatamento contribui para o aumento da poluição do planeta?",
        alternativas: [
            "Sim, ele reduz a capacidade da Terra de absorver CO2 e acelera o aquecimento global",
            "Não, o desmatamento não tem relação com a poluição ou o aquecimento global"
        ]
    }
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.lenght){
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for (const alternativa of perguntaAtual.alternativas){
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
} 
mostraPergunta();

function respostaSelecionada(opcaoSelecionada){
    const afirmacoes = opcaoSelecionada.afirmacoes;
    historiaFinal = afirmacoes;
    historiaFinal  += afirmacoes + "";
    atual++;
    mostraPergunta();
}
function motraResultado(){
    caixaPerguntas.textContent = "parabens";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "você conseguiu";
}