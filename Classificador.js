// Desafio de código do Boot Camp - Blip (Classificador de Héroi)
// Algoritmo para realizar a classificação de um héroi informado. 

console.log ("Seja bem vindo ao classificador de hérois, digite o nome do seu héroi")
let heroiName = prompt()
console.log ("Agora, digite o valor de experiência (XP) do " + heroiName)
let heroiLevel = number(prompt(heroiLevel))
let condition = "S"

// Validação para garantir que o valor de XP seja positivo
while (heroiLevel < 1) {
    console.log("Valor de XP inválido. Por favor, digite um valor positivo.")
    console.log("Digite novamente o valor de experiência (XP) do " + heroiName)
    heroiLevel = number(prompt(heroiName))

// Estrutura de decisão para classificar o héroi com base no valor de XP
while (condition != "N"){
    if (heroiLevel <= 1000){
    console.log ("O héroi " + heroiName + " é classe Ferro")
    }else {
        if (heroiLevel >= 1001 && heroiLevel <= 2000)
            console.log ("O héroi " + heroiName + " é classe Bronze")
            else {
                if (heroiLevel >= 2001 && heroiLevel <= 5000) {
                console.log ("O héroi " + heroiName + " é classe Prata")
                }else {
                    if(heroiLevel >= 5001 && heroiLevel <= 7000){
                    console.log ("O héroi " + heroiName + " é classe Ouro")
                    }else {
                        if(heroiLevel >= 7001 && heroiLevel <= 8000){
                        console.log ("O héroi " + heroiName + " é classe Platina")
                        } else {
                            if(heroiLevel >= 8001 && heroiLevel <= 9000){
                            console.log ("O héroi " + heroiName + " é classe Ascendente")
                            } else {
                                if(heroiLevel >= 9001 && heroiLevel <= 10000){
                                console.log ("O héroi " + heroiName + " é classe Imortal")
                                } else {
                                    console.log ("O héroi " + heroiName + " é classe Radiante")}
                            }
                        }
                    }
                }
            }   
        }
       
    console.log("Deseja classificar outro héroi? (S/N)")

    // Validação para garantir que a resposta seja "S" ou "N"
    indication = prompt(indication)
    condition = indication.toUpperCase()
    if (condition == "S"){
        console.log ("Digite o nome do seu héroi")
        heroiName = prompt()
        console.log ("Agora, digite o valor de experiência (XP) do " + heroiName)
        heroiLevel = number(prompt(heroiLevel))
    }
}

console.log("Obrigado por usar o classificador de hérois, até a proxima!")}