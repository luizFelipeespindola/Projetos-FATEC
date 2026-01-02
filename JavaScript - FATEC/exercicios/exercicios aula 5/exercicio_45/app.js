function enviar() {
    let valor_1 = document.getElementById("salario").value

    let valor_2 = valor_1 * 1.25

    document.getElementById("resposta").innerHTML = `O valor do Salario com um  aumento de 25% é de : ${valor_2} `

    console.log("O valor do nov salario é de " + valor_2)
}