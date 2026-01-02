let livro = parseFloat(prompt('Valor do livro'))
let porcentagem = 90

let desconto = (livro * porcentagem) /100

console.log('Valor do livro: ' + livro)
console.log('Valor do livro com 10% de desconto: ' + desconto)
 

document.getElementById('text').innerHTML = ` Valor do livro: ${livro} <br> Valor do livro com desconto de 10%: ${desconto}`