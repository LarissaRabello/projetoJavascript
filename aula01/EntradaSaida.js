// Importando a biblioteca
// Acessando a biblioteca e passar a responsabilidade para dentro da constante leia
const leia = require('readline-sync')

// Podemos declarar as variáveis em apenas uma linha
// Declarando variáveis
let nome, distancia

// Entrada de dados
console.log("Digite o seu nome: ")  // print
nome = leia.question()              // chamando a variável através da biblioteca

// comando \n serve para quebra ("pular") de linhas
console.log("\nDigite a distância percorrida em sua corrida: ")   // print
distancia = leia.questionFloat()    // chamando a variável através da biblioteca

// Saída de dados
console.log("\nBom dia, " + nome)
console.log("\nA distância percorrida foi de: " + distancia)

// Ou podemos declarar linha por linha
let nome2
let distancia2

