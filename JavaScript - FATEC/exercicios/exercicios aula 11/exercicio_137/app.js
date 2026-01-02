let resultado = document.getElementById('resultado')

let alunos = []

function ex(){

    let nome = document.getElementById('nome').value
    let n1 = Number(document.getElementById('n1').value)
    let n2 = Number(document.getElementById('n2').value)
    let n3 = Number(document.getElementById('n3').value)

    // validação
    if(nome === "" || n1 < 0 || n2 < 0 || n3 < 0){
        alert("Erro: dados inválidos.")
        return
    }

    let media = (n1 + n2 + n3) / 3

    let situacao = ""

    if(media < 6){
        situacao = "Reprovado"
    }else if(media < 8){
        situacao = "Recuperação"
    }else{
        situacao = "Aprovado"
    }

    let obj = {
        nome: nome,
        nota1: n1,
        nota2: n2,
        nota3: n3,
        media: media.toFixed(2),
        status: situacao
    }

    alunos.push(obj)

    resultado.innerHTML = ""

    for(let i = 0; i < alunos.length; i++){

        let cor = ""

        if(alunos[i].status === "Reprovado"){
            cor = `<span style="color:red">`
        }else if(alunos[i].status === "Recuperação"){
            cor = `<span style="color:orange">`
        }else{
            cor = `<span style="color:green">`
        }

        resultado.innerHTML += `
        <tr>
            <td>${cor}${alunos[i].nome}</span></td>
            <td>${cor}${alunos[i].nota1}</span></td>
            <td>${cor}${alunos[i].nota2}</span></td>
            <td>${cor}${alunos[i].nota3}</span></td>
            <td>${cor}${alunos[i].media}</span></td>
            <td>${cor}${alunos[i].status}</span></td>
        </tr>
        `
    }
}
