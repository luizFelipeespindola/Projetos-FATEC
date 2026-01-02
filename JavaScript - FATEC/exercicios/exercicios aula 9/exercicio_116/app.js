const array = []

let tBody = document.getElementById("resposta")

function enviar() {

    let p = Number(document.getElementById("num_1").value)
    let taxa = Number(document.getElementById("num_2").value) / 100
    let n = Number(document.getElementById("num_3").value)


    if (p <= 0 || taxa <= 0 || n <= 0) {

        alert("Erro nos numeros")

    } else {

        let valorAcumulado = p * ((Math.pow(1 + taxa, n) - 1) / taxa)

         const obj = {
        AplicacaoMensal: p,
        TaxadeJuros: taxa,
        Meses: n,
        Total: valorAcumulado,
    }

    array.push(obj)

    console.log(array)

    tBody.innerHTML = ""

    for (let i = 0; i < array.length; i++) {

        tBody.innerHTML += `
            <tr>
                <td>${array[i].AplicacaoMensal}</td>
                <td>${array[i].TaxadeJuros}</td>
                <td>${array[i].Meses}</td>
                <td>${array[i].Total.toFixed(2)}</td>
            </tr>
        `

    }

    }

   

}