const prompt = require('prompt-sync')()
let soma = 0;

while (true) {
    let numero = parseInt(prompt("Digite um número (0 para parar):"));

    if (numero === 0) {
        break;
    }

    soma += numero
}

console.log(`A soma de todos os números digitados é: ${soma}`)