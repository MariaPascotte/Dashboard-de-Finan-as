const botao = document.querySelector('#btn-adicionar');
const inputValor = document.querySelector('#valor-input');
const displaySaldo = document.querySelector('#valor-saldo');

let saldoAtual = 0;

botao.addEventListener('click', function(){
    const valorDigitado = parseFloat(inputValor.value);
    if (! isNaN(valorDigitado)){
        saldoAtual += valorDigitado;
        displaySaldo.innerText = saldoAtual.toFixed(2);
        inputValor.value = '';
    } else {
        alert("Por favor, digite um número válido!");
    }
});