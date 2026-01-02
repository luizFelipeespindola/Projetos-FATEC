function verificarNumero() {
    let n = Number(document.getElementById("numero").value);

    if (isNaN(n)) {
        document.getElementById("resultado").innerHTML = "Digite um número válido!";
        document.getElementById("resultado").style.color = "black";
        return;
    }

    // Verifica se é par ou ímpar
    if (n % 2 === 0) {
        let quadrado = n * n;
        document.getElementById("resultado").innerHTML = `Número: ${n} <br> Ao quadrado: ${quadrado}`;
        document.getElementById("resultado").style.color = "blue";
    }

    if (n % 2 !== 0) {
        let cubo = n * n * n;
        document.getElementById("resultado").innerHTML = `Número: ${n} <br> Ao cubo: ${cubo}`;
        document.getElementById("resultado").style.color = "green";
    }
}