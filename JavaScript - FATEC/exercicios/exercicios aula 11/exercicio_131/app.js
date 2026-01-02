array = []

function enviar(){
    let num = Number(document.getElementById("num_01").value)
    let corpo = document.getElementById("resposta")

    if(num <= 0){
        corpo.innerHTML = `<tr><td colspan="2"><span style="color:red">Erro</span></td></tr>`
        return
    }

    let resultado = ""

    if(num % 4 === 0 && num % 6 === 0){
        resultado = `<span style="color:green">Múltiplo de 4 e 6</span>`
    }else if(num % 4 === 0){
        resultado = `<span style="color:blue">Múltiplo de 4</span>`
    }else if(num % 6 === 0){
        resultado = `<span style="color:yellow">Múltiplo de 6</span>`
    }else{
        resultado = `<span style="color:red">Nenhum</span>`
    }

    let obj = { numero: num, resultado: resultado }
    array.push(obj)

    corpo.innerHTML = ""

    for(let i of array){
        corpo.innerHTML += `
        <tr>
            <td>${i.numero}</td>
            <td>${i.resultado}</td>
        </tr>`
    }
}
