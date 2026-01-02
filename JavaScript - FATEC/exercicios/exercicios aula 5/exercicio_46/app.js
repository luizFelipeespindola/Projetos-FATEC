function enviar(){
    let degrau = document.getElementById("degrau").value

    let altura = document.getElementById("altura").value


    let resultadoFin = altura / degrau

    document.getElementById("resposta").innerHTML = `Sera preciso subir ${resultadoFin} degraus`


    console.log("Sera preciso subir",+ resultadoFin,"degraus" )
}