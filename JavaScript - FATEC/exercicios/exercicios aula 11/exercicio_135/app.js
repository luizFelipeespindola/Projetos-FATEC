array = []

function enviar(){
    let N = Number(document.getElementById("num_01").value)
    let corpo = document.getElementById("resposta")

    if(N <= 0){
        corpo.innerHTML = `<tr><td colspan="2"><span style="color:red">Erro</span></td></tr>`
        return
    }

    let impares = []
    let soma = 0

    for(let i = 1; i <= N; i++){
        if(i % 2 !== 0){
            impares.push(i)
            soma += i
        }
    }

    let obj = {
        N:N,
        lista:impares.join(", "),
        soma:soma,
        total:impares.length
    }

    array.push(obj)

    corpo.innerHTML = ""

    for(let i of array){
        corpo.innerHTML += `
        <tr>
            <td>${i.N}</td>
            <td>Ímpares: ${i.lista} | Soma: ${i.soma} | Total: ${i.total}</td>
        </tr>`
    }
}
