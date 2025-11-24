// Función recursiva para calcular factorial
function factorial(n) {
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * factorial(n - 1); // Llamada recursiva
}

function calcularFactorial() {
  let numero;
  
  do {
    numero = prompt("Ingresa un número entero positivo:");
    numero = Number(numero);

    if (isNaN(numero) || numero < 0 || !Number.isInteger(numero)) {
      alert("Ingresa un número entero positivo.");
      numero = null;
    }
  } while (numero === null);

  // Cálculo usando recursividad
  const resultado = factorial(numero);

  console.log(`El factorial de ${numero} es: ${resultado}`);
  document.getElementById("resultado").textContent =
    `El factorial de ${numero} es: ${resultado}`;
}
