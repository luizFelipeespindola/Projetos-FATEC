function enviar() {
    let n1 = Number(document.getElementById("nota_1").value);
    let n2 = Number(document.getElementById("nota_2").value);
    let n3 = Number(document.getElementById("nota_3").value);


    if (n1 < 0 || n1 > 10 || n2 < 0 || n2 > 10 || n3 < 0 || n3 > 10) {
        document.getElementById("resultado").innerHTML = "Erro: valores inválidos (0 a 10)";
        document.getElementById("resultado").style.color = "black";
        return;
    }


    let media = (n1 + n2 + n3) / 3;


    if (media >= 7.5) {
        document.getElementById("resultado").innerHTML = `Aprovado e sua media é: ${media.toFixed(2)}`;
        document.getElementById("resultado").style.color = "green";
    }

    if (media < 7.5) {
        document.getElementById("resultado").innerHTML = `Reprovado e sua media é: ${media.toFixed(2)}`;
        document.getElementById("resultado").style.color = "red";
    }
}