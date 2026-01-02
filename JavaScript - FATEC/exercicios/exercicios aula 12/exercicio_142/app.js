let resultado = document.getElementById('resultado')
let arr = []

function enviar(){
    let p = entrada.value.trim().toLowerCase()
    let tipo = ""
    let span = ""

    if(["mercúrio","venus","vênus","terra","marte"].includes(p)){
        tipo = "Rochoso"
        span = `<span style="background:orange; padding:10px; margin:8px; display:inline-block;">`
    }else if(["júpiter","saturno","urano","netuno"].includes(p)){
        tipo = "Gasoso"
        span = `<span style="background:blue; padding:10px; margin:8px; display:inline-block;">`
    }else{
        alert("Planeta inválido!")
        return
    }

    arr.push({planeta:p, tipo:tipo, span:span})

    resultado.innerHTML = ""
    for(let i=0;i<arr.length;i++){
        resultado.innerHTML += `
        ${arr[i].span}
        Planeta: ${arr[i].planeta}<br>
        Tipo: ${arr[i].tipo}
        </span>
        `
    }
}
