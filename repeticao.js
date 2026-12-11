// Alt + Shift + Seta para Baixo
/* console.log("7 x 1 = 7");
console.log("7 x 2 = 14");
console.log("7 x 3 = 21");
console.log("7 x 4 = 28");
console.log("7 x 5 = 35");
console.log("7 x 6 = 42");
console.log("7 x 7 = 49");
console.log("7 x 8 = 56");
console.log("7 x 9 = 63");
console.log("7 x 10 = 70");
console.log(); 

for (let i = 1; i <= 10; i++) {
    console.log(`7 x ${i} = ${7 * i}`)
} 

    const leitor = require("prompt-sync")();

    const nomeUsuario = leitor("Digite seu nome: ");
    let letras = 0;

    for (let i = 0; i < nomeUsuario.length; i++) {
        if (nomeUsuario[i] !== " ")
            letras++;
    }

    console.log(`Contei ${letras} letras no seu nome.`) */

    /* const leitor = require("prompt-sync")();

    const senha = "656567"

    let entradaUsuario = leitor("Digite sua senha: ");

    while (entradaUsuario !== SENHA) {
        console.log("Senha incorreta.\n");
        entradaUsuario = leitor("Redigite sua senha: ");
    }

    console.log("Acesso liberado!"); */

    const leitor = require("prompt-sync")();

    let idade;

    do{
        idade = Number(leitor("Digite a idade (de 0 a 110)"));
    } while(idade < 0 || idade > 110 || Number.isNaN(idade));

    console.log(`\nIdade registrada: ${idade}`);