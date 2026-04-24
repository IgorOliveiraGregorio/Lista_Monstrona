const prompt = require('prompt-sync')()

const estudante = prompt("Você é estudante? (sim/não): ")
const ehEstudante = estudante.toLowerCase() === "sim"
const idade = prompt("Qual sua idade? ")

if (ehEstudante || idade>60)
    console.log("Você tem direito ao desconto.")
else
    console.log("Você não tem direito ao desconto.")