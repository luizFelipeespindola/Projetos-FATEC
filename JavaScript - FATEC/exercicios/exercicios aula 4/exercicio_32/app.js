let num_1 = parseFloat(prompt("Digite o numero"))

let ele2 = Math.pow(num_1,2)
let ele3 = Math.pow(num_1,3)
let ele4 = Math.pow(num_1,4)
let ele5 = Math.pow(num_1,5)

document.getElementById("text").innerHTML = `O número digitado foi ${num_1} <br>E seu valor elevado a 2 é ${ele2} <br> Elevado a 3 é ${ele3}  <br> Elevado a 4 é ${ele4} <br> Elevado a 5 é
 ${ele5}`