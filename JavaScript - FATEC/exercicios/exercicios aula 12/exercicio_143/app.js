let arr = []
function enviar(){
    let c = entrada.value.trim().toLowerCase()
    let hemi = ""
    let span = ""

    if(["cassiopeia","ursas maior","ursas menor","lira"].includes(c)){
        hemi = "Hemisfério Norte"
        span = `<span style="background:blue; padding:10px; margin:8px; display:inline-block;">`
    }else if(["cruzeiro do sul","centauro","carina","peixe austral"].includes(c)){
        hemi = "Hemisfério Sul"
        span = `<span style="background:green; padding:10px; margin:8px; display:inline-block;">`
    }else{
        alert("Constelação inválida!")
        return
    }

    arr.push({nome:c, hemisferio:hemi, span:span})

    resultado.innerHTML = ""
    for(let i=0;i<arr.length;i++){
        resultado.innerHTML += `
        ${arr[i].span}
        Constelação: ${arr[i].nome}<br>
        ${arr[i].hemisferio}
        </span>
        `
    }
}
