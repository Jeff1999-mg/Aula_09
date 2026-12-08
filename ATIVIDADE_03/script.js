
function calcularHospedagem() {

    // Valor da diária
    const diaria = 180;

    // Capturando os valores dos campos
    const noites = Number(document.getElementById("noites").value);
    const hospedes = Number(document.getElementById("hospedes").value);

    // Calculando o valor total
    const total = diaria * noites;

    // Calculando o valor por hóspede
    const valorPessoa = total / hospedes;

    // Formatando os valores em reais
    const totalFormatado = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    const pessoaFormatado = valorPessoa.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    // Criando a mensagem usando template literal
    const mensagem = `${noites} noites para ${hospedes} hóspedes: ${totalFormatado} (${pessoaFormatado} por pessoa)`;

    // Exibindo o resultado na tela
    document.getElementById("resultado").textContent = mensagem;
}
