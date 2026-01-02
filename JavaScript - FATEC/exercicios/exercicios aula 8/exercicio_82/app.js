function enviar(){

    let num_01 = Number(document.getElementById("num_1").value)
    let num_02 = Number(document.getElementById("num_2").value)
    let num_03 = Number(document.getElementById("num_3").value)
    let num_04 = Number(document.getElementById("num_4").value)
    let num_05 = Number(document.getElementById("num_5").value)


    let media = (num_01 + num_02 + num_03 + num_04 + num_05)/5


    document.getElementById("resposta").innerHTML = `O Resultado da media foi: ${media}`


}