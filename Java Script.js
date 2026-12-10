function iniciarPrograma() {
//CRIAÇÃO DE DUAS VARIAVEIS E PEDIDO PROMPT//
let numero1 = (prompt("Introduz o primeiro número:"));
let numero2 = (prompt("Introduz o segundo número:"));
//ATRIBUIR VARIAVEL À SOMA DOS DOIS NUMEROS "resultado"//
let resultado = numero1 + numero2;
//ALERTAR O RESULTADO//
alert(resultado);
document.getElementById("numero1").textContent = numero1;
document.getElementById("numero2").textContent = numero2;
document.getElementById("resultado").textContent = resultado;
}

function compararConversoes() {
   let numero1 = parseInt(prompt("Introduz um número inteiro:"));
   let numero2 = parseFloat(prompt("Introduz um número decimal:"));
   
   let resultado = numero1 + numero2;

   alert("O resultado é: " + resultado);
   
   document.getElementById("numero1").textContent = numero1;
   document.getElementById("numero2").textContent = numero2;
   document.getElementById("resultado").textContent = resultado;
}
