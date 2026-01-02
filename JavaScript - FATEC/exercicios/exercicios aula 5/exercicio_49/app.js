function enviar(){
   
    let nota_1s = Number(document.getElementById("nota_1").value)

    let nota_2s = Number(document.getElementById("nota_2").value)

    let nota_3s = Number(document.getElementById("nota_3").value)

    let nota_4s = Number(document.getElementById("nota_4").value)

    let nota_5s = Number(document.getElementById("nota_5").value)



    let soma = (nota_1s + nota_2s + nota_3s + nota_4s + nota_5s) / 5

    document.getElementById("resposta").innerHTML = `Sua media é: ${soma}`

}