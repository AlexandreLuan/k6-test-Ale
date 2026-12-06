<div align="center">

# 📊 K6 Load & Performance Testing

**Validação de disponibilidade, capacidade, estabilidade e limites de APIs com Grafana k6**

[![Grafana k6](https://img.shields.io/badge/Grafana%20k6-Performance-7D64FF?style=for-the-badge&logo=k6&logoColor=white)](https://k6.io/docs/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![QA Engineering](https://img.shields.io/badge/QA%20Engineering-EBAC%20Study-0A66C2?style=for-the-badge)](#)

[Visão Geral](#-visão-geral) •
[Trilha Prática](#-trilha-prática) •
[Cenários de Teste](#-cenários-de-teste) •
[Autor](#-assinatura--contato)

</div>

---

## 🎯 Visão Geral

Repositório focado em testes de carga e performance com **k6**, cobrindo desde a configuração inicial e métricas até validações com `check()`/`expect()`, `thresholds`, autenticação JWT dinâmica (`geraToken.js`), relatórios HTML e suites em `tests/`.

<details>
<summary><strong>🔌 Endpoints da API Alvo (Clique para expandir)</strong></summary>

- `GET /api/health` — Verificação de saúde da aplicação (público)
- `POST /api/login` — Autenticação com retorno de token JWT
- `GET /api/books` — Consulta de livros (público)
- `GET /api/users` — Consulta de usuários (requer token JWT)

</details>

---

## 🧭 Trilha Prática

- **[passo-1-setup/](passo-1-setup)** — Execução inicial baseada em iterações
- **[passo-2-metricas/](passo-2-metricas)** — Usuários virtuais (`VUs`) e duração
- **[passo-3-asserts-limits/](passo-3-asserts-limits)** — `check()`, `expect()` e `thresholds`
- **[passo-4-token/](passo-4-token)** — Token estático e token dinâmico (`geraToken.js`)
- **[passo-5-report/](passo-5-report)** — Geração de relatório HTML com dashboard

<details>
<summary><strong>💻 Como rodar no Windows (PowerShell)</strong></summary>

```powershell
k6 run passo-1-setup/test.js
k6 run tests/smoke-test.js
```

</details>

---

## 🧪 Cenários de Teste (`tests/`)

- **Smoke Test (`smoke-test.js`):** Checagem rápida de disponibilidade (2 VUs, 10s)
- **Load Test (`load-test.js`):** Carga esperada de operação (50 VUs, 2min)
- **Stress Test (`stress-test.js`):** Elevação progressiva até 200 VUs
- **Spike Test (`spike-test.js`):** Pico repentino de até 400 VUs em 30s
- **Soak Test (`soak-test.js`):** Estabilidade prolongada (200 VUs por 1h)
- **Breakpoint Test (`breakpoint-test.js`):** Busca do ponto de ruptura (até 50.000 VUs)

---

## ✍️ Assinatura & Contato

Feito com foco em **Qualidade de Software (QA)** e aprendizado contínuo por **Alexandre Luan**.

[![GitHub](https://img.shields.io/badge/GitHub-AlexandreLuan-181717?style=flat-square&logo=github)](https://github.com/AlexandreLuan)
