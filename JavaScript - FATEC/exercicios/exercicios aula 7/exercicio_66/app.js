function enviar() {

    let num_01 = Number(document.getElementById("num_1").value)
    let num_02 = Number(document.getElementById("num_2").value)
    let num_03 = Number(document.getElementById("num_3").value)

    // Numero 1 //

    if (num_01 > 0) {

        document.getElementById("resposta_1").innerHTML = `O numero ${num_01} é positivo`

    } else if (num_01 < 0) {

        document.getElementById("resposta_1").innerHTML = `O numero ${num_01} é negativo`

    } else if (num_01 === 0) {

        document.getElementById("resposta_1").innerHTML = `O numero ${num_01} é nulo`
    }

    // Numero 2 //

    if (num_02 > 0) {

        document.getElementById("resposta_2").innerHTML = `O numero ${num_02} é positivo`

    } else if (num_02 < 0) {

        document.getElementById("resposta_2").innerHTML = `O numero ${num_02} é negativo`

    } else if (num_02 === 0) {

        document.getElementById("resposta_2").innerHTML = `O numero ${num_02} é nulo`
    }

    // Numero 3 //

    if (num_03 > 0) {

        document.getElementById("resposta_3").innerHTML = `O numero ${num_03} é positivo`

    } else if (num_03 < 0) {

        document.getElementById("resposta_3").innerHTML = `O numero ${num_03} é negativo`

    } else if (num_03 === 0) {

        document.getElementById("resposta_3").innerHTML = `O numero ${num_03} é nulo`

    }

    // Maior Numero //


    let numeroMaior = Math.max(num_01, num_02, num_03)

    document.getElementById("resposta_4").innerHTML = `O maior numero foi ${numeroMaior}`


}

