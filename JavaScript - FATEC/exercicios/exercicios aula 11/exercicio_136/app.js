let total = document.getElementById('total')
let row = document.getElementById('resultado')

let arrPalavras = []

function ex() {

    let p = document.getElementById('texto').value

    // validação: vazio ou contém número
    if (p === "" || /\d/.test(p)) {
        alert("Erro: digite apenas letras.")
        return
    }

    let contador = 0
    let vogais = ""

    for (let i = 0; i < p.length; i++) {

        switch (p[i].toLowerCase()) {
            case 'a':
            case 'e':
            case 'i':
            case 'o':
            case 'u':
            case 'A':
            case 'E':
            case 'I':
            case 'O':
            case 'U':    

                contador++
                vogais += p[i] + ", "
                break
        }
    }

    // remove a última vírgula e espaço
    if (vogais !== "") {
        vogais = vogais.slice(0, -2)
    }

    let corTexto = ""

    // cores conforme enunciado
    if (contador === 0) {
        corTexto = `<span style="color:red">`
    } else if (contador >= 1 && contador <= 3) {
        corTexto = `<span style="color:blue">`
    } else {
        corTexto = `<span style="color:green">`
    }

    let obj = {
        palavra: p,
        qtdVogais: contador,
        vogaisEncontradas: vogais
    }

    arrPalavras.push(obj)

    total.innerHTML = `<p>Total de palavras: ${arrPalavras.length}</p>`

    row.innerHTML = ""

    for (let i = 0; i < arrPalavras.length; i++) {

        let span = ""

        if (arrPalavras[i].qtdVogais === 0) {
            span = `<span style="color:red">`
        } else if (arrPalavras[i].qtdVogais <= 3) {
            span = `<span style="color:blue">`
        } else {
            span = `<span style="color:green">`
        }

        row.innerHTML += `
        <p>
            ${span}
            Palavra: ${arrPalavras[i].palavra}<br>
            Qtd de vogais: ${arrPalavras[i].qtdVogais}<br>
            Vogais encontradas: ${arrPalavras[i].vogaisEncontradas}
            </span>
        </p>
        `
    }
}
