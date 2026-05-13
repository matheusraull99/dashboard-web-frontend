# Dashboard Web Frontend

Painel de controle responsivo com HTML, CSS e JavaScript puro. Sem dependências de build — basta abrir no browser.

## Estrutura de componentes

```mermaid
graph TD
    HTML["index.html"]
    CSS["style.css\nTema escuro + layout"]
    JS["app.js\nLógica + dados mock"]
    CJS["Chart.js 4\nCDN"]

    HTML --> CSS
    HTML --> JS
    HTML --> CJS

    JS --> C1["renderCards()\nKPIs e métricas"]
    JS --> C2["renderLineChart()\nReceita vs Meta"]
    JS --> C3["renderDoughnutChart()\nCategorias"]
    JS --> C4["renderTable()\nTabela de tarefas"]
    JS --> C5["updateClock()\nRelógio em tempo real"]

    C2 --> CJS
    C3 --> CJS

    style HTML fill:#6366f1,color:#fff
    style CJS fill:#f59e0b,color:#000
```

## Tecnologias

- HTML5 semântico
- CSS3 (variáveis CSS, Grid, Flexbox)
- JavaScript ES2022 (sem frameworks)
- Chart.js 4 (gráficos — CDN)

## Funcionalidades

- Cards de métricas com variação percentual
- Gráfico de linha: Receita vs Meta mensal
- Gráfico de rosca: Distribuição por categoria
- Tabela de tarefas com badges de status e barras de progresso
- Relógio em tempo real
- Layout responsivo (mobile-first)
- Tema escuro

## Como usar

Abra `index.html` diretamente no browser — sem instalação, sem build:

```bash
# Linux/Mac
open index.html

# Windows
start index.html
```

Ou use o Live Server do VS Code para hot reload durante desenvolvimento.

## Estrutura

```
dashboard-web-frontend/
├── index.html   # Estrutura da página
├── style.css    # Estilos e tema escuro
├── app.js       # Lógica, dados mock e gráficos
└── README.md
```

## Personalização

Edite as constantes no topo de `app.js` para alterar os dados:

- `MOCK_VENDAS` — dados do gráfico de receita
- `MOCK_CATEGORIAS` — distribuição por categoria
- `MOCK_TAREFAS` — lista de tarefas da tabela

Para conectar a uma API real, substitua os dados mock por chamadas `fetch()`.
