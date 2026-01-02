let row = document.getElementById('resultado')

let arrLua = []

function enviar(){
    let diaMes = document.getElementById("diaMes").value;
    let faseLua = ""
    let corCard = ""

    if (diaMes >= 1 && diaMes <= 30) {
        if (diaMes >= 1 && diaMes <= 7){
        faseLua = "Lua Nova";
        corCard = "azul"

    } else if (diaMes >= 8 && diaMes <= 14){
        faseLua = "Quarto Crescente"
        corCard = "verde"
    } else if (diaMes >= 15 && diaMes <= 21){
        faseLua = "Lua Cheia"
        corCard = "amarelo"
    } else if (diaMes >= 22 && diaMes <= 30) {
        faseLua = "Quarto Minguante"
        corCard = "roxo"
    }

    let objLua = {
        dia: diaMes,
        luaCalc: faseLua,
        cor: corCard
    }

    arrLua.push(objLua)

    row.innerHTML = '';

    for(let i = 0; i < arrLua.length; i++){
        row.innerHTML += `
        <div class="${arrLua[i].cor} col-6 text-white border border-5 my-2">
        <strong>Dia Informado: </strong> ${arrLua[i].dia} <br>
        <strong>Fase da Lua: </strong> ${arrLua[i].luaCalc} <br>
        </div>
        `
    }

    } else {
        alert("Precisa ser um número de 1 a 30!")
    }
}