array = []

function enviar(){
    let N = Number(document.getElementById("num_01").value)
    let corpo = document.getElementById("resposta")

    if(N <= 0){
        corpo.innerHTML = `<tr><td colspan="2"><span style="color:red">Erro</span></td></tr>`
        return
    }

    let pares = []

    for(let i = 0; i <= N; i++){
        if(i % 2 === 0){
            pares.push(i)
        }
    }

    let texto = ""

    if(N <= 10){
        texto = `<span style="color:blue">${pares.join(", ")} | Total: ${pares.length}</span>`
    }else if(N <= 50){
        texto = `<span style="color:green">${pares.join(", ")} | Total: ${pares.length}</span>`
    }else{
        texto = `<span style="color:red">${pares.join(", ")} | Total: ${pares.length}</span>`
    }

    let obj = {N:N, pares:pares.join(", "), total:pares.length, texto:texto}
    array.push(obj)

    corpo.innerHTML = ""

    for(let i of array){
        corpo.innerHTML += `
        <tr>
            <td>${i.N}</td>
            <td>${i.texto}</td>
        </tr>`
    }
}
