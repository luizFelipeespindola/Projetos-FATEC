function enviar(){

    let deposito = Number(document.getElementById("num_1").value)
    let juros = Number(document.getElementById("num_2").value)

    if(deposito <= 0 || juros<=0){

        alert("erro")

    }else{
       let rendimento = deposito *(juros / 100)
       let tudo = redimento + deposito
       

        console.log(deposito,rendimento,tudo)
    }

}