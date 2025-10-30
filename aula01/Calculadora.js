// Importanto a biblioteca
const leia = require("readline-sync")

// Declarando a variável
let celsius, fahreheit

// Entrada de dados
celsius = leia.questionFloat("Insira a temperatura em Celsius: ")

// Processamento
fahreheit = celsius * 1.8 + 32

// Saída de dados
console.log("A temperatura em fahreheit é: " + fahreheit)
console.log("A temperatura em fahreheit é: %f", fahreheit)