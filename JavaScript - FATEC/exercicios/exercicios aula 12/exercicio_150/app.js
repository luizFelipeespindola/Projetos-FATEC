let row = document.getElementById('resultado')
arrPalavras = []

function enviar(){
    let p = document.getElementById("texto").value;
    let vogais = ""
    let consoantes = ""
    let contadorVogais = 0
    let contadorConsoantes = 0
    let contadorCaracteres = 0;

   if (p.length < 5) {
    alert("ERRO: a palavra deve ter no mínimo 7 caracteres.");
    } else {
    for( let i = 0; i < p.length; i++){

        switch(p[i]){
        case 'a':
        case 'A':
        case 'e':
        case 'E':
        case 'i':
        case 'I':
        case 'o':
        case 'O':
        case 'u':
        case 'U':
        vogais += p[i];
        contadorVogais++;
        break;

        default:
        consoantes += p[i]
        contadorConsoantes++
        break
        
        }
    }

    if (contadorVogais > contadorConsoantes){
        cor = "alert rosa"
    } else if (contadorConsoantes > contadorVogais){
        cor = "alert verde"
    } else if (contadorConsoantes == contadorVogais){
        cor = "alert cinza"
    }

    let objPalavra = {
        palavraOriginal: p,
        vogais: vogais,
        consoantes: consoantes,
        corCard: cor,
    }

    arrPalavras.push(objPalavra)
    console.log(arrPalavras)

    row.innerHTML = '';

    for(let i = 0; i < arrPalavras.length; i++){
        row.innerHTML += `
        <div class="${arrPalavras[i].corCard} col-2">
        <strong>Palavra: </strong> ${arrPalavras[i].palavraOriginal} <br>
        <strong>Vogais: </strong> ${arrPalavras[i].vogais} <br>
        <strong>Consoantes: </strong> ${arrPalavras[i].consoantes} <br>
        
        `
    }
    } 

    console.log(contadorVogais)
    console.log(contadorConsoantes)
}

