array = []

function enviar(){
    let N = Number(document.getElementById("num_01").value)
    let corpo = document.getElementById("resposta")

    if(N <= 0){
        corpo.innerHTML = `<tr><td colspan="2"><span style="color:red">Erro</span></td></tr>`
        return
    }

    let lista = []

    for(let i = N; i >= 0; i--){
        lista.push(i)
    }

    let texto = ""

    if(N < 15){
        texto = `<span style="color:blue">${lista.join(", ")} | Total: ${lista.length}</span>`
    }else if(N <= 40){
        texto = `<span style="color:green">${lista.join(", ")} | Total: ${lista.length}</span>`
    }else{
        texto = `<span style="color:red">${lista.join(", ")} | Total: ${lista.length}</span>`
    }

    let obj = {inicio:N, seq:lista.join(", "), total:lista.length, texto:texto}
    array.push(obj)

    corpo.innerHTML = ""

    for(let i of array){
        corpo.innerHTML += `
        <tr>
            <td>${i.inicio}</td>
            <td>${i.texto}</td>
        </tr>`
    }
}
