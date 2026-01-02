function enviar(){

    let num_01 = Number(document.getElementById("num_1").value)
    

    if(num_01 < 0 || num_01 > 60){

        console.log("erro")
        alert("Digite um Numero MAIOR que zero e MENOR ou IGUAL a 60")

    }else if(num_01 === 60){

        let zerar = 0

        console.log(zerar)


    }else if(num_01 > 0){

        let proximo = num_01 + 1

        console.log(proximo)


    }


}