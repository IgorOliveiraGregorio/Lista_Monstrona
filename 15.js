const prompt = require('prompt-sync')()

const quantidade = parseInt(prompt("Quantas notas você quer inserir? "))
let soma = 0

for (let i = 1; i <= quantidade; i++) {
  const nota = parseFloat(prompt(`Digite a nota ${i}: `))
  soma += nota
}

const media = soma / quantidade;
console.log(`Sua média é de: ${media}`)