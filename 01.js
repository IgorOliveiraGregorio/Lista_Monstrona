const prompt = require('prompt-sync')()
const n1 = parseFloat(prompt("Digite sua primeira nota: "))
const n2 = parseFloat(prompt("Digite sua segunda nota: "))

const media = ((n1 + n2)/2)
console.log(`Sua média de notas é: ${media}`)