const MOCK_VENDAS = {
  labels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul"],
  receita: [42000, 58000, 51000, 73000, 68000, 89000, 95000],
  meta: [50000, 55000, 60000, 65000, 70000, 80000, 90000],
};

const MOCK_CATEGORIAS = {
  labels: ["SaaS", "Consultoria", "Suporte", "Licenças"],
  valores: [45, 25, 18, 12],
};

const MOCK_TAREFAS = [
  { id: 1, nome: "Integração Bitrix24", responsavel: "Matheus", status: "ativo", progresso: 80 },
  { id: 2, nome: "Deploy API produção", responsavel: "Ana", status: "pendente", progresso: 45 },
  { id: 3, nome: "Relatório mensal", responsavel: "Carlos", status: "ativo", progresso: 100 },
  { id: 4, nome: "Migração banco de dados", responsavel: "Julia", status: "erro", progresso: 30 },
  { id: 5, nome: "Automação de emails", responsavel: "Pedro", status: "pendente", progresso: 60 },
];

function formatCurrency(v) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function renderCards() {
  const receitaAtual = MOCK_VENDAS.receita.at(-1);
  const receitaAnterior = MOCK_VENDAS.receita.at(-2);
  const variacao = (((receitaAtual - receitaAnterior) / receitaAnterior) * 100).toFixed(1);
  const positivo = variacao > 0;

  document.getElementById("cards").innerHTML = `
    <div class="card">
      <div class="label">Receita do Mês</div>
      <div class="value">${formatCurrency(receitaAtual)}</div>
      <div class="delta ${positivo ? "up" : "down"}">${positivo ? "▲" : "▼"} ${Math.abs(variacao)}% vs mês anterior</div>
    </div>
    <div class="card">
      <div class="label">Meta Atingida</div>
      <div class="value">${Math.round((receitaAtual / MOCK_VENDAS.meta.at(-1)) * 100)}%</div>
      <div class="delta up">▲ Meta: ${formatCurrency(MOCK_VENDAS.meta.at(-1))}</div>
    </div>
    <div class="card">
      <div class="label">Tarefas Ativas</div>
      <div class="value">${MOCK_TAREFAS.filter(t => t.status === "ativo").length}</div>
      <div class="delta up">de ${MOCK_TAREFAS.length} tarefas totais</div>
    </div>
    <div class="card">
      <div class="label">Com Erro</div>
      <div class="value" style="color:var(--red)">${MOCK_TAREFAS.filter(t => t.status === "erro").length}</div>
      <div class="delta down">requerem atenção</div>
    </div>
  `;
}

function renderLineChart() {
  const ctx = document.getElementById("lineChart").getContext("2d");
  new Chart(ctx, {
    type: "line",
    data: {
      labels: MOCK_VENDAS.labels,
      datasets: [
        {
          label: "Receita",
          data: MOCK_VENDAS.receita,
          borderColor: "#6366f1",
          backgroundColor: "rgba(99,102,241,0.1)",
          fill: true,
          tension: 0.4,
          pointBackgroundColor: "#6366f1",
        },
        {
          label: "Meta",
          data: MOCK_VENDAS.meta,
          borderColor: "#94a3b8",
          borderDash: [5, 5],
          fill: false,
          tension: 0.4,
          pointRadius: 0,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { color: "#94a3b8" } } },
      scales: {
        x: { ticks: { color: "#94a3b8" }, grid: { color: "#1e293b" } },
        y: {
          ticks: { color: "#94a3b8", callback: v => "R$ " + (v / 1000).toFixed(0) + "k" },
          grid: { color: "#334155" },
        },
      },
    },
  });
}

function renderDoughnutChart() {
  const ctx = document.getElementById("doughnutChart").getContext("2d");
  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: MOCK_CATEGORIAS.labels,
      datasets: [{
        data: MOCK_CATEGORIAS.valores,
        backgroundColor: ["#6366f1", "#22c55e", "#f59e0b", "#ef4444"],
        borderWidth: 0,
      }],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "bottom", labels: { color: "#94a3b8", padding: 16 } },
      },
      cutout: "70%",
    },
  });
}

function renderTable() {
  const rows = MOCK_TAREFAS.map(t => `
    <tr>
      <td>${t.nome}</td>
      <td>${t.responsavel}</td>
      <td><span class="badge ${t.status}">${t.status}</span></td>
      <td>
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <div class="progress-bar" style="flex:1"><div class="fill" style="width:${t.progresso}%"></div></div>
          <span style="color:var(--text-muted);font-size:0.75rem;width:2rem">${t.progresso}%</span>
        </div>
      </td>
    </tr>
  `).join("");

  document.getElementById("tabela").innerHTML = `
    <table>
      <thead><tr><th>Tarefa</th><th>Responsável</th><th>Status</th><th>Progresso</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function updateClock() {
  const el = document.getElementById("clock");
  if (el) el.textContent = new Date().toLocaleString("pt-BR");
}

document.addEventListener("DOMContentLoaded", () => {
  renderCards();
  renderLineChart();
  renderDoughnutChart();
  renderTable();
  updateClock();
  setInterval(updateClock, 1000);
});
