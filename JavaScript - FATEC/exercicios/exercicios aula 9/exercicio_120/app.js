let array = []

function enviar(){

    let num_01 = Number(document.getElementById("num_1").value)

    if(num_01< 100 || num_01 > 999){

        console.log("erro")
        alert("Digite o Numero certo")
        return

    }

    let centenas = Math.floor(num_01 / 100)   

    let p_ou_i = (centenas % 2 === 0) ? "Par" : "Impar"

    let obj = {

        NumeroDigitado: num_01 ,
        AlgarismoCentena: centenas,
        ParOuImpar: p_ou_i,

    }

    array.push(obj)

    console.table(array)

}




