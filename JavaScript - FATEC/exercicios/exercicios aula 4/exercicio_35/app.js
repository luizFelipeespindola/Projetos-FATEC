let num_1 = parseFloat(prompt("Digite o valor do raio"))

let area = Math.PI * Math.pow(num_1,2)
let perimetro = 2 * Math.PI * num_1


document.getElementById("text").innerHTML = ` A area da circuferencia é: ${area} <br> O perimetro da circuferencia é: ${perimetro}`