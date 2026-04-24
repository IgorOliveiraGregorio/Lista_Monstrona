const prompt = require('prompt-sync')()

const ano = parseInt(prompt("Qual seu ano de nascimento? "))
const verificacao = 2026-ano

if (verificacao>=18)
    console.log("Você ja atingiu a maioridade.")
else
    console.log("Você ainda não atingiu a maioridade")