function enviar(){
    let num_01 = Number(document.getElementById("num_1").value)



    if(num_01 <=0 || num_01 > 24){
        
        console.log("erro")

    }else{
        let conversion = num_01 * 60

        console.log(conversion)
        document.getElementById("resposta").innerHTML = `Esses foram os minutos passados: ${conversion}`
    }
}