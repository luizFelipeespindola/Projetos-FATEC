let baseM = parseFloat(prompt("Digite o valor da base maior"))
let baseMen = parseFloat(prompt("Digite o valor da base menor"))
let altura = parseFloat(prompt("Digite o valor da altura"))


let area = ( ( baseMen + baseM) * altura) / 2

document.getElementById("text").innerHTML = ` O valor da area do trapesio é: ${area}`