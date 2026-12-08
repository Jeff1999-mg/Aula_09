
// Dados pessoais da personal trainer
const nome = "Marina Alves"; // const: o nome não será alterado.

// Número do registro profissional
const cref = "123456-G/MG"; // const: o registro profissional é fixo.

// Quantidade de alunos ativos
let alunosAtivos = 25; // let: a quantidade de alunos pode mudar.

// Preço dos planos
const precoBasico = 99.90; // const: o preço definido para o plano básico.
const precoPlus = 149.90; // const: o preço definido para o plano Plus.
const precoPremium = 219.90; // const: o preço definido para o plano Premium.

// Atendimento a domicílio
const atendeDomicilio = true; // const: representa uma informação fixa (sim).

// Quantidade de alunos novos neste mês
let alunosNovos = 5; // let: essa quantidade pode mudar mensalmente.

// Total recebido no mês
let totalRecebido = (alunosAtivos - alunosNovos) * precoBasico
                  + alunosNovos * precoPlus;
// let: o total pode mudar conforme a quantidade de alunos e os planos contratados.

// Exibindo os dados no console
console.log("Nome:", nome);
console.log("CREF:", cref);
console.log("Alunos ativos:", alunosAtivos);
console.log("Preço do plano básico: R$", precoBasico);
console.log("Preço do plano Plus: R$", precoPlus);
console.log("Preço do plano Premium: R$", precoPremium);
console.log("Atende a domicílio:", atendeDomicilio);
console.log("Alunos novos neste mês:", alunosNovos);
console.log("Total recebido no mês: R$", totalRecebido);
