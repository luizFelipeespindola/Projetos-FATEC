let num_1 = parseFloat(prompt("Digite um numero"))

let raizQ = Math.sqrt(num_1,2)
let raizCu = Math.cbrt(num_1,3)

document.getElementById('text').innerHTML = `O numero digitado foi ${num_1} <br> Sua raiz cubica é ${raizCu} <br> Sua raiz quadrada ${raizQ}`