const prompt = require('prompt-sync')()

const senha = 123456
const entrada = prompt("Digite a senha: ")

if (entrada == senha)
    console.log("Senhas coincidem.")
else
    console.log("Senhas não coincidem.")