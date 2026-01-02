function enviar(){

    let par = []

    for(let i = 0; i <= 50; i++){

        if(i % 2 === 0){

            par.push(i)

            
        }





    }

    document.getElementById("resutlado").innerHTML = `Os números pares até 50 são: ${par.join(', ')}`

}