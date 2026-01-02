function enviar(){

    let valor = document.getElementById("celsius").value

    let converção = valor*(9.0/5.0)+32.0

    document.getElementById("resposta").innerHTML = `O valor em celsius é: ${valor}<br> O valor em Fahrenheit é: ${converção}`



}