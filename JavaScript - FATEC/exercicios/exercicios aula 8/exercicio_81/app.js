function enviar(){

    let array_par = []

    let array_impar = []


    for(let i = 0; i <=20; i++){

        if(i % 2 === 0){

            array_par.push(i)


        }else{

            array_impar.push(i)


        }




    }

    document.getElementById("resposta").innerHTML = `Os numeros pares são: ${array_par.join(", ")} <br><br> Os numeros impares são: ${array_impar.join(", ")}`


}