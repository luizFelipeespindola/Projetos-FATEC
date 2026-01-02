const array = [] 

function enviar() {
    let youName = document.getElementById("name").value
    let age = Number(document.getElementById("num_1").value)
    let tBody = document.getElementById("resposta")

    if(age <= 0){
        alert("Digite uma idade válida")
        return
    }

    let classification = ""
    let classeCSS = ""

    if(age < 12){

        classification = "Criança"

        classeCSS = "crianca"

    } else if(age >= 12 && age <= 17){

        classification = "Adolescente"

        classeCSS = "adolescente"

    } else if(age >= 18 && age <= 59){

        classification = "Adulto"

        classeCSS = "adulto"

    } else {
        
        classification = "Idoso"

        classeCSS = "idoso"
    }

   
    const obj = {
        Nome: youName,
        Idade: age,
        Classe: classification,
        ClasseCSS: classeCSS
    }

    array.push(obj)

    tBody.innerHTML = ""

  
    for(let i = 0; i < array.length; i++){
        tBody.innerHTML += `
            <tr>
                <td>${array[i].Nome}</td>
                <td>${array[i].Idade}</td>
                <td class="${array[i].ClasseCSS}">${array[i].Classe}</td>
            </tr>
        `
    }
}
