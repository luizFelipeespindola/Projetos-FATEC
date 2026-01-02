let word = document.getElementById("word")
let resultado = document.getElementById("resultado")
let cor = ""
let arr = []

function verificar() {

    let texto = word.value
    let contador = 0
    let vogalaux = 0

    for (let i=0; i<texto.length; i++)
        switch(texto[i]){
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
                contador++;
                break;
        }

        for (let i=0; i<texto.length; i++)
        switch(texto[0]){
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
                vogalaux++;
                break;
        }

        for (let i=0; i<texto.length; i++)
        switch(texto[texto.length-1]){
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
                vogalaux++;
                break;
        }
    
    if (contador == 1) cor = "alert alert-success"
    else if (contador == 0) cor = "alert alert-danger"
    else if (vogalaux == 2) cor = "alert alert-primary"
    else cor = "alert alert-info"

    let obj = {

        palavra: word.value,
        primeira: texto[0],
        ultima: texto[texto.length - 1],
        wordcolor: cor

    }
    
    arr.push(obj)

    resultado.innerHTML=''
    for (let i = 0; i<arr.length; i++) {
        resultado.innerHTML+=`
        <div class="${arr[i].wordcolor} col-2">
        <strong>Palavra: </strong> ${arr[i].palavra} <br>
        <strong>Primeira Letra: </strong> ${arr[i].primeira} <br>
        <strong>Última Letra: </strong> ${arr[i].ultima} <br>
        </div>
        `
    }

}