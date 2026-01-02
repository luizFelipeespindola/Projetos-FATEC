array = []

let tBody = document.getElementById("resposta")

function enviar(){

    num_1 = Number(document.getElementById("num_01").value)

    let situacao = ''

    if(num_1 < 0 || num_1 > 10){

        alert("Erro")

    }else if(num_1 < 5){

        situacao = `<span style="color:red">Reprovado</span>`

    }else if(num_1 >= 5 && num_1 < 7){

        situacao = `<span style="color:orange">Recuperação</span>`

    }else{

        situacao = `<span style="color:green">Aprovado</span>`

    }

    ObjArray = {

        Nota: num_1,
        Situação: situacao,

    }

    array.push(ObjArray)

    tBody.innerHTML = ""

    for(let i = 0 ; i < array.length; i++){

        tBody.innerHTML += `
            <tr>
                <td>${array[i].Nota}</td>
                <td>${array[i].Situação}</td>
            </tr>
        `

    }





}