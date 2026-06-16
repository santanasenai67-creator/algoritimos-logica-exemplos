// Instalação do módulo para rodar
// npm install prompt-sync

// Chamada o módulo para rodar este progama
const prompt = require('prompt-sync')()

// Coletando a nota e a frequência (Digitado pelo usuário)
let nota = parseFloat(prompt("informe a nota: (0 a 10): "))
let frequência = parseFloat(prompt("informe a frequência: (0 a 10): "))
console.log("")

// Condicional para verificar se Aprovado ou não 
if (nota >= 7 && frequencia >= 75) {
    console.log("Aluno Aprovado!!")
} else {
    console.log("Aluno Reprovado")
}