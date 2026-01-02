let resultado = document.getElementById('resultado')

let registros = []

function enviar() {

    let dist = Number(document.getElementById('dist').value)
    let comb = Number(document.getElementById('comb').value)

    if (dist <= 0 || comb <= 0) {
        alert("Distância e litros devem ser maiores que zero!")
        return
    }

    let consumo = dist / comb

    let classificacao = ""
    let spanCor = ""

    // DEFINE COR E TEXTO NO MESMO LUGAR
    if (consumo < 8) {
        classificacao = "Muito alto"
        spanCor = `<span style="background:red; color:black; padding:10px; margin:8px; display:inline-block; border-radius:8px;">`
    } else if (consumo <= 12) {
        classificacao = "Moderado"
        spanCor = `<span style="background:orange; color:black; padding:10px; margin:8px; display:inline-block; border-radius:8px;">`
    } else {
        classificacao = "Econômico"
        spanCor = `<span style="background:green; color:black; padding:10px; margin:8px; display:inline-block; border-radius:8px;">`
    }

    // OBJETO COM SPAN DENTRO
    let obj = {
        distancia: dist,
        combustivel: comb,
        consumo: consumo.toFixed(2),
        classificacao: classificacao,
        span: spanCor
    }

    registros.push(obj)

    resultado.innerHTML = ""

    // MOSTRA SEM IF NO FOR
    for (let i = 0; i < registros.length; i++) {
        resultado.innerHTML += `
            ${registros[i].span}
                Distância: ${registros[i].distancia} km <br>
                Litros: ${registros[i].combustivel} L <br>
                Consumo: ${registros[i].consumo} km/L <br>
                Classificação: ${registros[i].classificacao}
            </span>
        `
    }
}
