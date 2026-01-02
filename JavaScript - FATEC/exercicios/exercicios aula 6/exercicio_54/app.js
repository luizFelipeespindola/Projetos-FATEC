function enviar(){

    let num_1 = Number(document.getElementById("numero").value)
    let resposta_1 = document.getElementById("resposta")

    if(num_1 % 2 == 0){

        document.getElementById("resposta").innerHTML = `O resultado é par`
        document.getElementById("resposta").style.color = "green"
    }else{

        document.getElementById("resposta").innerHTML = `O resultado é impar`
         document.getElementById("resposta").style.color = "red"
        
    }


}