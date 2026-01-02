function enviar() {

    let num_01 = Number(document.getElementById("num_1").value)
    let num_02 = Number(document.getElementById("num_2").value)

    if (num_01 <= 0 || num_02 <= 0) {

        console.log("erro")

    }

    // faturamento anual

    let fitasAlugadas = Math.floor(num_01 / 3)
    let valorPorMes = fitasAlugadas * num_02
    let valorAnual = valorPorMes * 12

    console.log(valorAnual)


    // multas mensais

    let valorComMulta = num_02 * 0.10
    let fitasAtrasadas = fitasAlugadas / 10
    let preçoComMulta = valorComMulta * fitasAtrasadas
    let preçoComMultaAnual = Math.floor(preçoComMulta * 12)

    console.log(preçoComMultaAnual)


    // Quantidade de fitas ao ano

    let fitasEstragadas = num_01 * 0.02
    let reposiçao = num_01 / 10
    let quantidadeDeFitas = Math.ceil((num_01 + reposiçao) - fitasEstragadas)

    console.log(quantidadeDeFitas)


    // Valor Anual Final

    let valorAnualDefinitivo = valorAnual + preçoComMultaAnual

    console.log(valorAnualDefinitivo)

}