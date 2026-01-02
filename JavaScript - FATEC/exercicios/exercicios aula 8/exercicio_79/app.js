function enviar(){

    let num_01 = Number(document.getElementById("num_1").value)

    let array = []

    for(let i = 1; i <=10; i++){

        array.push(num_01 * i)

    }

    document.getElementById("resposta").innerHTML = `A sequencia dos numeros ficou: ${array.join(", ")}`

}