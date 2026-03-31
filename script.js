// Evento do formulário
document.getElementById('numeroForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio do formulário

    const numero = parseFloat(document.getElementById('numero').value);
    const operacao = document.getElementById('operacao').value;

    if (operacao === "quadrado") {
        document.getElementById('resultado').textContent = "Quadrado: " + calcularQuadrado(numero);
    } else if (operacao === "cubo") {
        document.getElementById('resultado').textContent = "Cubo: " + calcularCubo(numero);
    } else {
        document.getElementById('resultado').textContent = "Selecione uma operação válida!";
    }
});

// Botão Voltar: limpa formulário e resultado
document.querySelector('.btn.btn-primary').addEventListener('click', function(event) {
    event.preventDefault(); // Impede o link de navegar
    document.getElementById('numeroForm').reset(); // Limpa campos do formulário
    document.getElementById('resultado').textContent = ""; // Limpa resultado
});

// Funções de cálculo
function calcularQuadrado(numero) {
    return numero * numero;
}

function calcularCubo(numero) {
    return numero * numero * numero;
}