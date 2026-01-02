
function verificarNumero() {
    let n = Number(document.getElementById("numero").value);

    // Validação
    if (n <= 0 || isNaN(n)) {
        document.getElementById("resultado").innerHTML = "Erro: digite um número positivo maior que zero!";
        document.getElementById("resultado").style.color = "red";
        return;
    }

    let resultado = "";

    // Se o número for par
    if (n % 2 === 0) {
        resultado += `O número digitado foi ${n}.<br>`;
        resultado += `Seu valor elevado ao quadrado é ${Math.pow(n,2)}.<br>`;
        resultado += `Seu valor elevado ao cubo é ${Math.pow(n,3)}.<br>`;
        resultado += `Seu valor elevado à sétima é ${Math.pow(n,7)}.<br>`;
        document.getElementById("resultado").style.color = "blue";
    }

    // Se o número for ímpar
    if (n % 2 !== 0) {
        resultado += `O número digitado foi ${n}.<br>`;
        resultado += `Sua raiz quadrada é ${Math.sqrt(n).toFixed(2)}.<br>`;
        resultado += `Sua raiz cúbica é ${Math.cbrt(n).toFixed(2)}.<br>`;
        resultado += `Sua raiz a sétima é ${(Math.pow(n, 1/7)).toFixed(2)}.<br>`;
        document.getElementById("resultado").style.color = "green";
    }

    document.getElementById("resultado").innerHTML = resultado;
}