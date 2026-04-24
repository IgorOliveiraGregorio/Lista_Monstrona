const prompt = require('prompt-sync')()

const num = parseInt(prompt("Digite um número inteiro: "));
let resultado = 1

for (let i = 2; i <= num; i++) {
  resultado *= i
}

console.log(`${num}! = ${resultado}`)