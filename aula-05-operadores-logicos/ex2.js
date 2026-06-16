const prompt = require('pormpt-sync')();

console.log("--- Bilheteria do parque ---");
let idade = parseInt(prompt("Informe a idade do visitante: "));

// No JavaScript, o operador lógico 'ou' é representado por ||
if (idade < 5 || idade >= 65) {
    console.log("Resulultado: Entrada Gratuita");
} else {
    console.log("Resultado: Paga ingresso normal");
}