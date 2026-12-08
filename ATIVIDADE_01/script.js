
// Constantes da padaria
const nomePadaria = "Padaria Pão Quente";
const anoFundacao = 1998;
const aceitaEncomendas = true;
const precoPaoFrances = 0.75;
const horarioAbertura = "06:00";

// Apresentação da padaria usando template literal
const apresentacao = `${nomePadaria}, desde ${anoFundacao}. Abrimos às ${horarioAbertura}.`;

// Variáveis
let promocaoDoDia = null;
let encomendaPendente;

// Apresentação
console.log(apresentacao);

// Verificação dos tipos
console.log(typeof nomePadaria);
console.log(typeof anoFundacao);
console.log(typeof aceitaEncomendas);
console.log(typeof precoPaoFrances);
console.log(typeof horarioAbertura);
console.log(typeof promocaoDoDia);
console.log(typeof encomendaPendente);
