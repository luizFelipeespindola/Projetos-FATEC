let array = []
let tbody = document.getElementById("resposta")

function enviar() {

    let valor = document.getElementById("num_01").value

    if (valor === "" || isNaN(valor)) {
        alert("Erro")
        return
    }

    let num = Number(valor)

    let sequencia = []

    for (let i = num; i >= 0; i--) {
        sequencia.push(i)
    }

    let texto = sequencia.join(",")

    let obj = {
        NumeroInicial: num,
        Sequencia: texto
    }

    array.push(obj)

    tbody.innerHTML = ""

    for (let i = 0; i < array.length; i++) {
        tbody.innerHTML += `
            <tr>
                <td>${array[i].NumeroInicial}</td>
                <td>${array[i].Sequencia}</td>
            </tr>
        `
    }
}
