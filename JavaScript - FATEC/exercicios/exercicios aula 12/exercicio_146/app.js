let arr = []
function enviar(){
    let p = entrada.value.trim()

    if(!/^[a-zA-Z]+$/.test(p)){
        alert("Não pode número nem símbolo!")
        return
    }

    let qtd = 0
    for(let i=0;i<p.length;i++){
        if("aeiouAEIOU".includes(p[i])){
            qtd++
        }
    }

    let span = qtd > 3
      ? `<span style="background:green; padding:10px; margin:8px; display:inline-block;">`
      : `<span style="background:blue; padding:10px; margin:8px; display:inline-block;">`

    arr.push({palavra:p, qtd:qtd, span:span})

    resultado.innerHTML = ""
    for(let i=0;i<arr.length;i++){
        resultado.innerHTML += `
        ${arr[i].span}
        Palavra: ${arr[i].palavra}<br>
        Vogais: ${arr[i].qtd}
        </span>
        `
    }
}
