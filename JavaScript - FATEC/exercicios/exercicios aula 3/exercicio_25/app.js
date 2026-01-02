let num_1 = parseFloat(prompt('Quantidade de amigos'))
let num_2 = parseFloat(prompt('Numeros de balas'))


let bala = num_2 / num_1 

console.log('Quantidade de amigos' + num_1)
console.log('Quantidade de balas: '+num_2)
console.log('Quantidade de balas que cada amigo vai receber: ' + bala)


document.getElementById('text').innerHTML = `Quantidade de amigos: ${num_1} <br> Quantidade de balas: ${num_2} <br> Quantidade de balas que cada amigo ira receber: ${bala}`