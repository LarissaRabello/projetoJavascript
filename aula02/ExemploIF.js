// Importando a biblioteca
const leia = require("readline-sync")

// Entrada de dados
let idade

console.log("Digite a sua idade: ")
idade = leia.questionInt()

// Processamento
if(idade < 18){
    console.log("Você não pode dirigir!")
}
console.log("Fim do programa")