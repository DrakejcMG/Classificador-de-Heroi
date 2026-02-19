// Desafio de código do Boot Camp - Blip (Classificador de Héroi)
// Algoritmo para realizar a classificação de um héroi informado. 

const prompt = require('prompt-sync')({ sigint: true });

console.log("Seja bem vindo ao classificador de hérois");

let condition = "S";

while (condition != "N") {

    let heroiName = prompt("Digite o nome do seu héroi: ");
    let heroiLevel = Number(prompt("Digite o valor de experiência (XP) do " + heroiName + ": "));

    // Validação para garantir que o valor de XP seja positivo
    while (heroiLevel < 1 || isNaN(heroiLevel)) {
        console.log("Valor de XP inválido. Por favor, digite um valor numérico positivo.");
        heroiLevel = Number(prompt("Digite novamente o valor de experiência (XP): "));
    }

   // Estrutura de decisão para classificar o héroi com base no valor de XP
    if (heroiLevel <= 1000) {
        console.log("O héroi " + heroiName + " é classe Ferro");
    } else if (heroiLevel <= 2000) {
        console.log("O héroi " + heroiName + " é classe Bronze");
    } else if (heroiLevel <= 5000) {
        console.log("O héroi " + heroiName + " é classe Prata");
    } else if (heroiLevel <= 7000) {
        console.log("O héroi " + heroiName + " é classe Ouro");
    } else if (heroiLevel <= 8000) {
        console.log("O héroi " + heroiName + " é classe Platina");
    } else if (heroiLevel <= 9000) {
        console.log("O héroi " + heroiName + " é classe Ascendente");
    } else if (heroiLevel <= 10000) {
        console.log("O héroi " + heroiName + " é classe Imortal");
    } else {
        console.log("O héroi " + heroiName + " é classe Radiante");
    }

    condition = prompt("Deseja classificar outro héroi? (S/N): ").toUpperCase();
}

console.log("Obrigado por usar o classificador de hérois, até a próxima!");

