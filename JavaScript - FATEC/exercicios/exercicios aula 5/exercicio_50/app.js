function enviar(){

    let valor = Number(document.getElementById("money").value)

    let gorjeta = valor * 0.10

    let valorConta = valor + gorjeta

    document.getElementById("resposta").innerHTML = `O valor da conta com a taxa de 10% do garçom: ${valorConta.toFixed(2)}`

}