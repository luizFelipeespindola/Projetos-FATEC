let row = document.getElementById('resultado')
arrPalavras = []

function enviar(){
    let p = document.getElementById("texto").value;
    let primeiraLetra = p[0];
    let ultimaLetra = p[p.length - 1];
    let classificacaoUltima = ""
    let classificacaoPrimeira = ""
    let contadorVogal = 0;
    let corCard = "";

    switch(primeiraLetra){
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
            classificacaoPrimeira = " [Vogal]"
            contadorVogal++;
            break;

            default:
            classificacaoPrimeira = " [Consoante]"
    }

    switch(ultimaLetra){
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
            classificacaoUltima = " [Vogal]"
            contadorVogal++;
            break;

            default:
            classificacaoUltima = " [Consoante]"
    }

    if (contadorVogal == 2){
        corCard = "amarelo"
    } else if (contadorVogal == 1){
        corCard = "laranja"
    } else {
        corCard = "vermelho"
    }

    let objPalavra = {
        palavraDigitada: p,
        primeiraLetra: primeiraLetra + classificacaoPrimeira,
        ultimaLetra: ultimaLetra + classificacaoUltima,
        corCard: corCard
    }

    arrPalavras.push(objPalavra)

    console.log(arrPalavras)

    row.innerHTML = '';

    for(let i = 0; i < arrPalavras.length; i++){
        row.innerHTML += `
        <div class="${arrPalavras[i].corCard} col-6 rounded-2">
        <strong>Palavra: </strong> ${arrPalavras[i].palavraDigitada} <br>
        <strong>Primeira Letra: </strong> ${arrPalavras[i].primeiraLetra} <br>
        <strong>Última Letra: </strong> ${arrPalavras[i].ultimaLetra} <br>

        `
    }
}