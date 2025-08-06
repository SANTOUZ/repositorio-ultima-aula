const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativa");
const caixaResultado = document.querySelector(".caixa-resultado");

const perguntas = [
    {

    enunciado:"Com quantas pessoas você ja se relacionou e ejaculou dentro e ficou com medo de engravidar e fugiu da sua cidade para evitar conflitos se perdeu numa cidade assombrada onde você teve que passar o resto da sua vida fugindo de demonios e conflitos antigos para no final você descobrir que tudo isso estava na sua cabeça e você estava numa intensa batalha espiritual e então depois de 10 anos você trancende a matéria e volta a realidade com um intelecto 10 vezes mais avançado preparado para curar o mundo de seus erros e mais intensos problemas, agora você é um deus e deve punir a humanidade que não tem o coração puro. Porém no fim você descobre que não engravidou ninguem e isso tudo foi um surto psicotico na sua cabeça, então voce acorda de um coma e é internado numa clinica psiquatrica por ser maluco, a sua vida acabou. Quantas vezes você ja passou por essa situação?",
    alternativas: 
        
    ["alternativa 1","alternativa 2"]
    
},

 {
    enunciado:"pergunta 2",
    alternativas: 
 
    ["alternativa 1","alternativa 2"]

},
{
    enunciado:"pergunta 3",
    alternativas: 
    
    ["alternativa 1","alternativa 2"]

},
{
    enunciado:"pergunta 4",
    alternativas: 
   
   ["alternativa 1","alternativa 2"]

},
{
    enunciado:"pergunta 5",
    alternativas: 
   
   ["alternativa 1","alternativa 2"]

}
];

let atual = 0;
let perguntaAtual;

function mostraPergunta()
{
    perguntaAtual = perguntas [atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
}   
mostraPergunta();

