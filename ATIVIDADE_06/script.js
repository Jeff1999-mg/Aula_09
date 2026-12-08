
// Preços dos produtos
let picole = 2.10;
let casquinha = 3.20;

// Realizando a soma
let total = picole + casquinha;

// Exibindo o resultado original no console
console.log("Resultado sem formatação:", total);

// Formatando o resultado com duas casas decimais
let totalFormatado = total.toFixed(2);

// Exibindo o resultado na página
document.getElementById("total").textContent =
    "Total: R$ " + totalFormatado;
