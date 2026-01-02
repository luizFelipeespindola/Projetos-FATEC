function IdadeEmDias(){
    let idade = document.getElementById("num_1").value

    let dias = parseFloat(idade *365)
    

    document.getElementById("anoDias").innerHTML = `Sua idade é ${idade} e ela em dias é ${dias}`


    console.log("Idade em anos: " + idade)
    console.log("Idade em dias: " + dias)



}

