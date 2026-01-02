function calcularQuadrados() {
  const numeros = [
    Number(document.getElementById("num_1").value),
    Number(document.getElementById("num_2").value),
    Number(document.getElementById("num_3").value),
    Number(document.getElementById("num_4").value),
    Number(document.getElementById("num_5").value),
  ];

  const quadrados = numeros.map(num => num ** 2);

  document.getElementById("resultado").innerHTML = 
    `Os quadrados dos números são: ${quadrados.join(", ")}`;
}