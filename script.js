const custosBase = {
  sp: { moradia: 2000, transporte: 400, alimentacao: 900, filho: 700 },
  rj: { moradia: 1800, transporte: 350, alimentacao: 850, filho: 650 },
  bh: { moradia: 1500, transporte: 300, alimentacao: 800, filho: 600 }
};

document.getElementById("formulario").addEventListener("submit", function(e) {
  e.preventDefault();

  const cidade = document.getElementById("cidade").value;
  const salario = parseFloat(document.getElementById("salario").value);
  const filhos = parseInt(document.getElementById("filhos").value);
  const transporteProprio = document.getElementById("transporte").value === "sim";

  const custo = custosBase[cidade];

  const gastoMoradia = custo.moradia;
  const gastoTransporte = transporteProprio ? custo.transporte + 300 : custo.transporte;
  const gastoAlimentacao = custo.alimentacao;
  const gastoFilhos = filhos * custo.filho;

  const totalGastos = gastoMoradia + gastoTransporte + gastoAlimentacao + gastoFilhos;
  const sobra = salario - totalGastos;
  const porcentagemSobra = Math.max(0, Math.min(100, (sobra / salario) * 100));

  // Atualizar HTML
  document.getElementById("resultado").style.display = "block";
  document.getElementById("gastos-lista").innerHTML = `
    <li>Moradia: R$ ${gastoMoradia.toFixed(2)}</li>
    <li>Transporte: R$ ${gastoTransporte.toFixed(2)}</li>
    <li>Alimentação: R$ ${gastoAlimentacao.toFixed(2)}</li>
    <li>Filhos: R$ ${gastoFilhos.toFixed(2)}</li>
    <li><strong>Total: R$ ${totalGastos.toFixed(2)}</strong></li>
  `;

  document.getElementById("sobra").textContent = sobra.toFixed(2);
  const barra = document.getElementById("barra-sobra");
  barra.style.width = porcentagemSobra + "%";
  barra.textContent = porcentagemSobra.toFixed(0) + "%";
  barra.style.backgroundColor = sobra >= 0 ? "#4CAF50" : "#e53935";
});
