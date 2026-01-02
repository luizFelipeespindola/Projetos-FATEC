function enviar(){

    let num_01 = Number(document.getElementById("num_1").value)

    if(num_01 < 0){

        console.log("ERRO")

        alert("ERRO DIGITE UM NUMERO MAIOR QUE ZERO")

    }else if(num_01 % 7 === 0 && num_01 % 3 === 0){

        console.log("O numero digitado é divisivel por 7 e 3")

        document.getElementById("resposta").innerHTML = `O numero digitado é divisivel por 7 e 3`



    }else{

        console.log("O numero digitado nao é divisivel por 7 e por 3")

        document.getElementById("resposta").innerHTML = `O numero digitado nao é divisivel por 7 e por 3`

    }

}