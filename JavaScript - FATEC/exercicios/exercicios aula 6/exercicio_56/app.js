function enviar() {
    let num_1 = Number(document.getElementById("nota_1").value)
    let num_2 = Number(document.getElementById("nota_2").value)

    
    if ((num_1 < 0 || num_2 < 0 ) && (num_1 > 10 || num_2 > 10)) {
        document.getElementById("resposta").innerHTML = `Erro nos valores das notas`
        document.getElementById("resposta").style.color = "black"
        return
    }

    
    let media = (num_1 + num_2) / 2

    
    if (media < 6) {
        document.getElementById("resposta").innerHTML = `Reprovado e sua média é: ${media}`
        document.getElementById("resposta").style.color = "red"

    }else if (media >= 6 && media < 7) {
        document.getElementById("resposta").innerHTML = `Está de recuperação e sua média é: ${media}`
        document.getElementById("resposta").style.color = "yellow"
        
    }else{
        document.getElementById("resposta").innerHTML = `Aprovado e sua média é: ${media}`
        document.getElementById("resposta").style.color = "green"
    }

    
}
