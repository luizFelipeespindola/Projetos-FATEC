function contarNumeros() {
  let positivos = 0;
  let negativos = 0;

  for (let i = 1; i <= 10; i++) {
    let numero = Number(prompt(`Digite o número ${i}:`));

    if (isNaN(numero)) {
      alert("Digite um número válido!");
      i--;
   
    } else if (numero > 0) {
      positivos++;
   
    } else if (numero < 0) {
      negativos++;
    }
    
  }

  document.getElementById("resultado").innerHTML = 
    `Números positivos: ${positivos} <br>` +
    `Números negativos: ${negativos}`;
}