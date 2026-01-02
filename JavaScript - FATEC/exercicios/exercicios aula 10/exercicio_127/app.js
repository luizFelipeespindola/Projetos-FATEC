let array = []

let tBody = document.getElementById("resposta")

function enviar(){

    let num_1 = Number(document.getElementById("num_01").value)

    let situacao = ""

    if(num_1 <= 5.59){

        situacao = `<span style="color:red">Madrugada</span>`
        

    }else if(num_1 <= 11.59){

        situacao = "Manhã"

    }else if(num_1 <= 17.59){

        situacao = `<span style="color:blue">Tarde</span>`

    }else if(num_1 <= 23.59){

        situacao = `<span style="color:orange">Noite</span>`
        
    }


    ObjArray = {

        Horas: num_1,
        Periodo: situacao,

    }

    array.push(ObjArray)


    tBody.innerHTML = ""

    for(let i = 0 ; i < array.length; i++){

        tBody.innerHTML += `
            <tr>
                <td>${array[i].Horas}</td>
                <td>${array[i].Periodo}</td>
            </tr>
        `

    }

}