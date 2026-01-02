function enviar(){
    let produto_1p = Number(document.getElementById("produto_1").value)

    let produto_2p = Number(document.getElementById("produto_2").value)

    let produto_3p = Number(document.getElementById("produto_3").value)

    let soma = produto_1p + produto_2p + produto_3p

    let descono10 = soma * 0.90

    let descono20 = soma * 0.80

    let descono30 = soma * 0.70

    let descono50 = soma * 0.50

    document.getElementById("resposta").innerHTML = `O valor da compra foi: ${soma}<br> Com desconto de 10%: ${descono10.toFixed(2)}<br>Com desconto de 20%: ${descono20.toFixed(2)}<br>Com desconto de 30%: ${descono30.toFixed(2)}<br>Com desconto de 50%: ${descono50.toFixed(2)}`

}