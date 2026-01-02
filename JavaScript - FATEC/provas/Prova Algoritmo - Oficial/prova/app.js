array = []

let tBody = document.getElementById("resposta")

function enviar(){
    let p = document.getElementById("texto").value;
    let vogais = ""
    let consoantes = ""
    let contadorVogais = 0
    let contadorConsoantes = 0
    let vogalMaiuscula = 0
    let vogalMinuscula = 0
    

   if (p.length < 7) {
    alert("ERRO: a palavra deve ter no mínimo 7 caracteres.");
    } else {
    for( let i = 0; i < p.length; i++){

        switch(p[i]){
        case 'A':
        case 'E':
        case 'I':
        case 'O':
        case 'U':
       
        vogais += p[i];
        contadorVogais++;
        vogalMaiuscula++;

        break;
        

        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
       
        vogais += p[i];
        contadorVogais++;
        vogalMinuscula++;
        break;

        default:
            consoantes += p[i]
            contadorConsoantes++
        break
        
        }

        
    }

    

    let objPalavra = {
        Palavra: p,
        Vogais: vogais,
        Consoantes: consoantes,
        ContadorVogal:contadorVogais,
        ContadorConsoante:contadorConsoantes,
        VogalMaiuscula:vogalMaiuscula,
        VogalMinuscula:vogalMinuscula,

    }

    array.push(objPalavra)

    console.log(array)

    tBody.innerHTML = ""

    for(let i = 0 ; i < array.length; i++){

        tBody.innerHTML += `
            <tr>
                <td>${array[i].Palavra}</td>
                <td>${array[i].Vogais}</td>
                <td>${array[i].Consoantes}</td>
                <td>${array[i].ContadorVogal}</td>
                <td>${array[i].ContadorConsoante}</td>
                <td>${array[i].VogalMaiuscula}</td>
                <td>${array[i].VogalMinuscula}</td>
            </tr>
        `
        
    }
}
    console.log(arrPalavras)
    console.log(contadorVogais)
    console.log(contadorConsoantes)
}

