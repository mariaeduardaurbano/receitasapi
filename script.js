const url = "https://receitasapi-b-2025.vercel.app/";

const receitas = [];

getReceitas();

function abrirModal() {
  document.getElementById("modal").style.display = "flex";
}

function fecharModal() {
  document.getElementById("modal").style.display = "none";
  limparCampos();
}

function getReceitas() {
  fetch(`${url}receitas`)
    .then((response) => response.json())
    .then((data) => {
      receitas.length = 0;
      data.forEach((receita) => receitas.push(receita));
      renderReceitas();
    });
}

function renderReceitas() {
  const main = document.querySelector("main");
  main.innerHTML = ""; 

  receitas.forEach((r) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${r.img}" alt="${r.nome}">
      <h2>${r.nome}</h2>
      <p><strong>Tipo:</strong> ${r.tipo}</p>
      <p>${r.ingredientes}</p>
      <p>${r.modoFazer}</p>
      <p><strong>R$:</strong> ${r.custoAproximado || "-"}</p>
    `;

    main.appendChild(card);
  });
}

function salvarReceita() {
  const nome = document.getElementById("nome").value.trim();
  const tipo = document.getElementById("tipo").value.trim();
  const ingredientes = document.getElementById("ingredientes").value.trim();
  const modoFazer = document.getElementById("modoFazer").value.trim();
  const img = document.getElementById("img").value.trim();
  const custoAproximado = document.getElementById("custoAproximado").value;

  if (!nome || !tipo) {
    alert("Preencha pelo menos nome e tipo!");
    return;
  }

  const novaReceita = {
    id: Date.now(),
    nome,
    tipo,
    ingredientes,
    modoFazer,
    img,
    custoAproximado: Number(custoAproximado),
  };

  receitas.push(novaReceita);
  renderReceitas();
  fecharModal();
}

function limparCampos() {
  document.getElementById("nome").value = "";
  document.getElementById("tipo").value = "";
  document.getElementById("ingredientes").value = "";
  document.getElementById("modoFazer").value = "";
  document.getElementById("img").value = "";
  document.getElementById("custoAproximado").value = "";
}