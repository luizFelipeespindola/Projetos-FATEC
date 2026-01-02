let arr = []
function enviar(){
    let p = entrada.value.trim().toLowerCase()
    let regiao = ""
    let span = ""

    if(["mercúrio","venus","vênus","terra","marte"].includes(p)){
        regiao = "Interno"
        span = `<span style="background:yellow; padding:10px; margin:8px; display:inline-block;">`
    }else if(["júpiter","saturno","urano","netuno"].includes(p)){
        regiao = "Externo"
        span = `<span style="background:purple; color:white; padding:10px; margin:8px; display:inline-block;">`
    }else{
        alert("Planeta inválido!")
        return
    }

    arr.push({planeta:p, regiao:regiao, span:span})

    resultado.innerHTML = ""
    for(let i=0;i<arr.length;i++){
        resultado.innerHTML += `
        ${arr[i].span}
        Planeta: ${arr[i].planeta}<br>
        Região: ${arr[i].regiao}
        </span>
        `
    }
}
