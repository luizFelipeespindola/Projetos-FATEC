function enviar() {

    let num_01 = Number(document.getElementById("num_1").value)
    let num_02 = Number(document.getElementById("num_2").value)
    let num_03 = Number(document.getElementById("num_3").value)

    //Numeros ao Quadrado//

    let Quadrado1 = Math.pow(num_01, 2)
    let Quadrado2 = Math.pow(num_02, 2)
    let Quadrado3 = Math.pow(num_03, 2)

    //Soma dos Quadrados//

    let soma = Quadrado1 + Quadrado2 + Quadrado3

    //Verificação se é impar ou par//

    if (soma % 2 === 0) {

        document.getElementById("resposta").innerHTML = `A soma dos numeros ao quadrado é ${soma} e ele é um numero Par`
   
    } else {
   
        document.getElementById("resposta").innerHTML = `A soma dos numeros ao quadrado é ${soma} e ele é um numero impar`
   
    }

}