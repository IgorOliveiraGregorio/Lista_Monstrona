const prompt = require('prompt-sync')()

const nota = parseFloat(prompt("Digite sua nota: "))
const frequencia = parseInt(prompt("Digite sua frequência: "))

if (nota>=7 && frequencia >= 75)
    console.log("Você está aprovado!")
else
    console.log("Você está reprovado.")