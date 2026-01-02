let num_1 = parseFloat(prompt("Digite o valor do raio maior"))
let num_2 = parseFloat(prompt("Digite o valor do raio menor"))

let areaMa = Math.PI * Math.pow(num_1,2)
let areaMe = Math.PI * Math.pow(num_2,2)

let area = areaMa - areaMe

document.getElementById("text").innerHTML = `A area da coroa circular é: ${area}`