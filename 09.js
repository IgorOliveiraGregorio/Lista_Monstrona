const prompt = require('prompt-sync')()

const num = parseFloat(prompt("Digite um número: "))

for (let i = 1; i <= 10; i++)
    console.log(`${num} x ${i} = ${num * i}`)