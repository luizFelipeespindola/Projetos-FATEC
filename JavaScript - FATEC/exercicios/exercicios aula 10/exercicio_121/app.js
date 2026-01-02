array = []

let tBody = document.getElementById("resposta")

function enviar(){

    let num_01 = Number(document.getElementById("num_1").value)

    
    let multiplo = ''

    if(num_01 < 0){
        console.log("erro")

        return

    } else if(num_01 % 2 === 0 && num_01 % 5 === 0){

        multiplo = "É multiplo de 2 e 5"

    }else if(num_01 % 2 === 0){

        multiplo = "É multiplo de 2"

    }else if(num_01 % 5 === 0){

        multiplo = "É multiplo de 5"

    }else{
        num_01 = `<span style="color:red">${num_01}</span>`
        multiplo = "Não é multiplo de 2 e de 5"
    }


   
    objetoArrey = {

        Numero: num_01,
        Multiplos: multiplo,
      


    }

    array.push(objetoArrey)

    console.table(array)

    

    for(let i = 0 ; i < array.length; i++){

        tBody.innerHTML += `
            <tr>
                <td>${array[i].Numero}</td>
                <td>${array[i].Multiplos}</td>
            </tr>
        `

    }

   
}