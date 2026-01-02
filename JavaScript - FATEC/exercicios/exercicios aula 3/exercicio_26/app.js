let valor = parseFloat(prompt('Valor total do dinheiro que sera dividio'))
let amigo = parseFloat(prompt('O primiero amigo ira receber'))


let dinheiro = amigo
let dinheiro_2 = amigo *= 2
let dinheiro_3 = amigo *= 2
let soma = dinheiro + dinheiro_2 + dinheiro_3
let sobra = valor - soma


if(soma>valor) {
    alert('O valor dividido sera maior que o VALOR TOTAL!!!')                   //comando para nao ultrapassar o valor total do dinheiro //
} else {


console.log('Valor total do dinheiro que sera dividio entre os amigos ' + valor)
console.log('Valor que o primeiro amigo ira receber ' + dinheiro)
console.log('Valor que o segundo amigo ira receber ' + dinheiro_2)
console.log('Valor que o terceiro amigo ira receber ' + dinheiro_3)
console.log('Sobrou: ' + sobra)

document.getElementById('text').innerHTML = `Valor total que sera dividido entre os amigos: ${valor} <br> Valor que o primeiro amigo ira receber: ${dinheiro} <br> Valor que o segundo amigo ira receber: ${dinheiro_2} <br> Valor que o terceiro amigo ira receber: ${dinheiro_3} <br> Sobrou: ${sobra}`

}