// Importando a biblioteca
const leia = require("readline-sync")

let nota1, nota2, media

nota1 = leia.questionFloat("Por gentileza, digite a primeira nota: ")
nota2 = leia.questionFloat("Por gentileza, digite a segunda nota: ")

/*  =  - > atribuição
    == - > igualdade | 5 == 5 */


// Processamento
media = (nota1 + nota2) / 2

if(media >= 6){
    console.log("Parabéns, você foi aprovado")
}else if(media == 5){
    console.log("Você precisará realizar a prova substituta")
}else{
    console.log("Você foi reprovade :(")
}