const prompt = require('prompt-sync')()

const salario = parseFloat(prompt("Digite o seu salário atual: "))
const reajuste = salario+(salario*0.15)

console.log(`Seu novo salário é: ${reajuste}`)