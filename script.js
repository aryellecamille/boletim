const aluno = {
    nome: "Aryelle",
    notas: [7, 8, 9],

    calcularMedia() {
        const soma = this.notas.reduce((total, nota) => total + nota, 0);
        return (soma / this.notas.length).toFixed(2);
    }
};

const { nome } = aluno;

document.getElementById("info").innerHTML = `<strong>Nome:</strong> ${nome}`;

function atualizar() {
    document.getElementById("resultado").innerHTML = `
    <p><strong>Notas:</strong> ${aluno.notas.join(", ")}</p>
    <p><strong>Média:</strong> ${aluno.calcularMedia()}</p>
  `;
}

function adicionarNota() {
    const input = document.getElementById("nota");
    const valor = Number(input.value);

    if (input.value === "") return;

    aluno.notas = [...aluno.notas, valor];

    input.value = "";
    atualizar();
}

atualizar();