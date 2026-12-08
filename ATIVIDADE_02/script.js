
// Fila de espera da barbearia
let filaDeEspera = 0;

// Tempo de cada corte em minutos
const tempoPorCorte = 30;

// Chegada de três clientes
filaDeEspera++;
console.log(`Clientes esperando: ${filaDeEspera}`);

filaDeEspera++;
console.log(`Clientes esperando: ${filaDeEspera}`);

filaDeEspera++;
console.log(`Clientes esperando: ${filaDeEspera}`);

// Atendimento de um cliente
filaDeEspera--;
console.log(`Clientes esperando: ${filaDeEspera}`);

// Cálculo do tempo estimado de espera
const tempoEstimado = filaDeEspera * tempoPorCorte;

console.log(`Espera estimada: ${tempoEstimado} minutos`);
