//INICIAR PROGRAMA//
function iniciarPrograma() {
//CRIAÇÃO DE DUAS VARIAVEIS E PEDIDO PROMPT//
let numero1 = (prompt("Introduz o primeiro número:"));
let numero2 = (prompt("Introduz o segundo número:"));
//ATRIBUIR VARIAVEL À SOMA DOS DOIS NUMEROS "resultado"//
let resultado = numero1 + numero2;
//ALERTAR O RESULTADO//
alert(resultado);
//SUBSTITUIR O ELEMENTO DE ID "numero1/2" E "resultado" PELO "numero1/2" E "resultado" NO HTML PARA FORMAR A TABELA//
document.getElementById("numero1").textContent = numero1;
document.getElementById("numero2").textContent = numero2;
document.getElementById("resultado").textContent = resultado;
}
//INICIAR PROGRAMA DA SEGUNDA PÁGINA//
function compararConversoes() {
   let numero1 = parseInt(prompt("Introduz um número inteiro:"));
   let numero2 = parseFloat(prompt("Introduz um número decimal:"));
//CRIAÇÃO DE DUAS VARIAVEIS E PEDIDO PROMPT// 
   let resultado = numero1 + numero2;
//ALERTAR O RESULTADO//
   alert("O resultado é: " + resultado);
   
   document.getElementById("numero1").textContent = numero1;
   document.getElementById("numero2").textContent = numero2;
   document.getElementById("resultado").textContent = resultado;
//SUBSTITUIR O ELEMENTO DE ID "numero1/2" E "resultado" PELO "numero1/2" E "resultado" NO HTML PARA FORMAR A TABELA//
}
