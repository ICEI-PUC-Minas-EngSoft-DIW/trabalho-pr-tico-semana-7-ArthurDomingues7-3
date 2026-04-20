let nome = prompt("Qual seu nome:");

let renda = Number(prompt("Digite sua renda mensal:"));

while (isNaN(renda) || renda <= 0) {
    renda = Number(prompt("Valor inválido. Digite uma renda válida:"));
}

let qtdDespesas = Number(prompt("Quantas despesas deseja informar? (1 a 5)"));

while (isNaN(qtdDespesas)) {
    qtdDespesas = Number(prompt("Valor inválido. Digite um número entre 1 e 5:"));
}
if (qtdDespesas < 1) {
    qtdDespesas = 1;
} else if (qtdDespesas > 5) {
    qtdDespesas = 5;
}

let totalDespesas = 0;

for (let i = 1; i <= qtdDespesas; i++) {
    
    let despesa = Number(prompt(`Digite o valor da despesa ${i}:`));

    while (isNaN(despesa) || despesa < 0) {
        despesa = Number(prompt(`Valor inválido. Digite a despesa ${i} novamente:`));
    }

    totalDespesas += despesa;
}

let mensagem = "";
let sobra = renda - totalDespesas;

if (totalDespesas > renda) {
    mensagem = "⚠️ Atenção: você gastou mais do que ganhou.";
} else {

    if (sobra >= renda * 0.3) {
        mensagem = "✅ Ótimo: boa margem de sobra.";
    } else {
        mensagem = "🙂 Ok: dá para melhorar a sobra.";
    }

}

let resultado = `
Nome: ${nome}
Renda: R$ ${renda.toFixed(2)}
Despesas: R$ ${totalDespesas.toFixed(2)}
Sobra: R$ ${sobra.toFixed(2)}
Situação: ${mensagem}
`;

alert(resultado);

console.log("===== RESULTADO DO ORÇAMENTO =====");
console.log(`Nome: ${nome}`);
console.log(`Renda: R$ ${renda.toFixed(2)}`);
console.log(`Despesas: R$ ${totalDespesas.toFixed(2)}`);
console.log(`Sobra: R$ ${sobra.toFixed(2)}`);
console.log(`Situação: ${mensagem}`);