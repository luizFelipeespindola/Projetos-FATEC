function enviar(){

    let num_01 = Number(document.getElementById("num_1").value)

    let fatorial = 1

    if(num_01 < 0){

        document.getElementById("resultado").innerHTML =  
        `DIGITE UM NUMERO VALIDO `; return

    }

    for(let i = num_01; i >= 1; i--){

    fatorial *= i


    }


    document.getElementById("resultado").innerHTML = 
        `O fatorial de ${num_01} é ${fatorial}`



}