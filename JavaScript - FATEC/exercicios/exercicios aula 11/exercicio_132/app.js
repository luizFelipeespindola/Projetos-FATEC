array = []

function enviar(){
    let mes = Number(document.getElementById("num_01").value)
    let corpo = document.getElementById("resposta")

    if(mes < 1 || mes > 12){
        corpo.innerHTML = `<tr><td colspan="2"><span style="color:red">Mês inválido</span></td></tr>`
        return
    }

    let dias = ""

    if(mes === 2){
        dias = `<span style="color:blue">28 dias</span>`
    }else if(mes === 4 || mes === 6 || mes === 9 || mes === 11){
        dias = `<span style="color:yellow">30 dias</span>`
    }else{
        dias = `<span style="color:green">31 dias</span>`
    }

    let obj = {mes:mes, dias:dias}
    array.push(obj)

    corpo.innerHTML = ""

    for(let i of array){
        corpo.innerHTML += `
        <tr>
            <td>${i.mes}</td>
            <td>${i.dias}</td>
        </tr>`
    }
}
