array = []

let h1 = document.getElementById("resposta")

function enviar(){

let num_1 = Number(document.getElementById("num_01").value)

let ParOurImpar = ''



if(num_1 <= 0 || num_1 > 10){

    alert("Erro")
    return

}else if(num_1 % 2 === 0){

    ParOurImpar = "Par"
    num_1 = `<span style="color:blue">${num_1}</span>`

}else{

    ParOurImpar = "Impar"
    num_1 = `<span style="color:red">${num_1}</span>`

}

ObjArray = {

    ParouImpar: ParOurImpar,
    Numero: num_1,

}

array.push(ObjArray)

h1.innerHTML = ""

for(let i = 0 ; i < array.length; i++){

        h1.innerHTML += `
            <h1> O numero digitado foi ${array[i].Numero}, e ele é ${array[i].ParouImpar}.</h1> <br>
        `
    }



}