let row = document.getElementById('resultado')

arrPalavras = []
function enviar(){
    let p = document.getElementById("texto").value;
    let vogalComeco = ""
    let vogalFim = ""
    let corCard = ""

    if (p.length >= 3){

        switch(p[0]){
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
            vogalComeco = "Começa com vogal"
            break;

            default:
            vogalComeco = "Não começa com vogal"
            break;
        }

        switch(p[p.length - 1]){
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
            vogalFim = " e termina com vogal" 
            break;

            default:
            vogalFim = " e não termina com vogal"
            break;
        }

        if (vogalComeco == "Começa com vogal" && vogalFim == " e termina com vogal"){
            corCard = "alert verde"
        } else if (vogalComeco == "Começa com vogal" && vogalFim == " e não termina com vogal"){
            corCard = "alert azul"
        } else if (vogalComeco == "Não começa com vogal" && vogalFim == " e termina com vogal" ){
            corCard = "alert amarelo"
        } else if (vogalComeco == "Não começa com vogal" && vogalFim == " e não termina com vogal") {
            corCard = "alert vermelho"
        }
        
        let objPalavra = {
        palavra: p,
        resultado: vogalComeco + vogalFim ,
        cor: corCard
        }

        arrPalavras.push(objPalavra)
        console.log(arrPalavras)

        row.innerHTML = '';

        for(let i = 0; i < arrPalavras.length; i++){
        row.innerHTML += `
        <div class="${arrPalavras[i].cor} col-2">
        <strong>Palavra: </strong> ${arrPalavras[i].palavra} <br>
        <strong>Resultado: </strong> ${arrPalavras[i].resultado} <br>

        `
    }


    } else {
        alert("Erro: a palavra deve ter pelo menos 3 caracteres.");
    }



    console.log(vogalComeco)
    console.log(vogalFim)
}