function enviar(){
    let peso = document.getElementById("peso").value

    let altura = document.getElementById("altura").value

   if (peso <= 0 || altura <= 0 || isNaN(peso) || isNaN(altura))
        {
        document.getElementById("resposta").innerHTML = `Erro: valores incorretos`;

        return
    }

    let calcular = peso / (altura * altura)

    document.getElementById("resposta").innerHTML = `Seu IMC é: ${calcular}`

}