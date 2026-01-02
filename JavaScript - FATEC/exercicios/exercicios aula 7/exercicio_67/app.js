function enviar(){

    let num_01 = Number(document.getElementById("num_1").value)
    let num_02 = Number(document.getElementById("num_2").value)

    let soma = num_01 + num_02

    if(soma > 10){

        let raizCub = Math.cbrt(soma)

        document.getElementById("resposta").innerHTML = `Os numeros digitados foram ${num_01} e ${num_02} o valor da soma entre eles é ${soma} e sua raiz cubica é ${raizCub}.`

    }else if(soma < 10){

        document.getElementById("resposta").innerHTML = `Os numeros digitados foram ${num_01} e ${num_02} o valor da soma entre eles é ${soma}`

    }

}