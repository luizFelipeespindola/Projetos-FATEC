let arr = []
function enviar(){
    let tipo = entrada.value.trim().toLowerCase()
    let clas = prompt("Digite a classificação").trim()
    let span = ""

    if(tipo === "solar"){
        span = `<span style="background:orange; padding:10px; margin:8px; display:inline-block;">`
    }else if(tipo === "lunar"){
        span = `<span style="background:blue; padding:10px; margin:8px; display:inline-block;">`
    }else{
        alert("Tipo inválido!")
        return
    }

    arr.push({tipo:tipo, classif:clas, span:span})

    resultado.innerHTML = ""
    for(let i=0;i<arr.length;i++){
        resultado.innerHTML += `
        ${arr[i].span}
        Tipo: ${arr[i].tipo}<br>
        Classificação: ${arr[i].classif}    
        </span>
        `
    }
}
