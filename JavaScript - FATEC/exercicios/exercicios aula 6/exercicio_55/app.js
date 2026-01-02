function enviar(){

    let num_01 = Number(document.getElementById("num_1").value)
    let num_02 = Number(document.getElementById("num_2").value)

    if(num_01 > num_02){

        document.getElementById("resposta").innerHTML = `Os números digitados foram ${num_01} e ${num_02} <br> O maior número é <span style = "color:blue">${num_01}</span>`
    


    }else{

        document.getElementById("resposta").innerHTML = `Os números digitados foram ${num_01} e ${num_02} <br> O maior número é <span style = "color:blue">${num_02}</span>`
    }
}