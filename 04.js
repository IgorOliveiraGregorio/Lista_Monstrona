const prompt = require('prompt-sync')()

const num = parseInt(prompt("Digite um número inteiro: "))

if (num%2 == 0)
    console.log("Ele é par")
else
    console.log("Ele é impar")