const formulario = document.querySelector("#formulario");
const corpo_tabela = document.querySelector("#corpo_tabela");

formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const Nome = document.querySelector("#Nome").value;
    const Rm = document.querySelector("#Rm").value;
    const Idade = document.querySelector("#Idade").value;

    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${Nome}</td>
        <td>${Rm}</td>
        <td>${Idade}</td>
    `;

    corpo_tabela.appendChild(tr);

    formulario.reset();
});