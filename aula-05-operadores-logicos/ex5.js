const prompt = require("prompt-sync")();

console.log("--- Análise de Empréstimo ---");
console.log("") // Linha em Branco

let salario = parseFloat(prompt("Qual o seu salario mensal? R$ "));
let Temfiador = prompt("Você possui um fiador? (s/n) ") === "s";
let nomeSujo = prompt ("Seu nome está sujo no Serasa? (s/n): ") === "s";
console.log("") // Linha em Branco

// Prioridade 1: não (|nomeSujo)
// Prioridade 2 e 3: agrupamos o 'ou' (||) e depois juntamos ocm o 'e' (&&)
if (!nomeSujo && (salario > 2000 || temFiador)) {
    console.log("Resultado: Empréstimo APROVADO!");
} else {
    console.log("Resultado: Empréstimo NEGADO.")
}
