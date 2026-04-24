const prompt = require('prompt-sync')()

const idade = parseInt(prompt("Qual sua idade? "))
const dias = idade*365

console.log(`Sua idade em dias é: ${dias}`)