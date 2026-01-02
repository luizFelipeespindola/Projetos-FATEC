array = []
let tBody = document.getElementById("resposta")

function enviar(){

    let num_1String = document.getElementById("num_01").value

    
    if(num_1String === "" || isNaN(num_1String)){
        alert("Erro")
        return
    }

    let num_1 = Number(num_1String)


    let fahrenheit = (num_1 * (9/5) + 32).toFixed(2)
    let kelvin = num_1 + 273.15



    let ObjArray = {
        Celsiu: num_1,
        Fahrenheit: fahrenheit,
        Kelvin: kelvin,
    }



    array.push(ObjArray)

    tBody.innerHTML = ""





    for(let i = 0 ; i < array.length; i++){
        tBody.innerHTML += `
            <tr>
                <td>${array[i].Celsiu}</td>
                <td>${array[i].Fahrenheit}</td>
                <td>${array[i].Kelvin}</td>
            </tr>
        `
    }




}
