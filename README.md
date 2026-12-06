# 📊 K6 Load & Performance Testing — Hub de Leitura

*Validação de carga e picos de tráfego na API do Hub de Leitura com Grafana k6*

[![Grafana k6](https://img.shields.io/badge/Grafana-k6-7D64FF?style=for-the-badge&logo=k6&logoColor=white)](https://grafana.com/docs/k6/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![QA Engineering](https://img.shields.io/badge/QA-Performance%20Testing-0A84FF?style=for-the-badge)](#%EF%B8%8F-estratégia-de-testes)

[Visão Geral](#-visão-geral) • [Estratégia de Testes](#%EF%B8%8F-estratégia-de-testes) • [Resultados e Evidências](#-resultados-e-evidências) • [Assinatura & Contato](#%EF%B8%8F-assinatura--contato)

---

## 🎯 Visão Geral

Projeto de testes de performance com **k6** aplicado à API do **Hub de Leitura** (`http://localhost:3000/api-docs/`), avaliando estabilidade, throughput e latência na consulta do catálogo de livros sob carga contínua e sob pico de usuários virtuais.

<details>
<summary>🔌 Endpoint e Validações da API Alvo (Clique para expandir)</summary>

- **Base URL:** `http://localhost:3000` (Swagger UI em `http://localhost:3000/api-docs/`)
- **Rota testada:** `GET /api/books` (consulta do catálogo de livros)
- **Validação (`check`):** resposta com `status === 200` (`Status code deve ser 200`)
- **Ritmo de iteração:** pausa de `1s` (`sleep(1)`) entre requisições de cada VU

</details>

---

## 🛠️ Estratégia de Testes

- **Load Test (`tests/load-test.js`):** carga constante de **50 VUs** durante **2 minutos** para validar estabilidade, taxa de requisições e latência em operação contínua.
- **Spike Test (`tests/spike-test.js`):** variação de carga em **4 estágios** (~50s), subindo até **100 VUs** e retornando a `0` VUs para observar o comportamento da API diante de um pico repentino de tráfego e na recuperação.

<details>
<summary>💻 Como rodar no Windows (PowerShell) com Relatório HTML</summary>

```powershell
$env:K6_WEB_DASHBOARD="true"; $env:K6_WEB_DASHBOARD_EXPORT="tests/load-test-report.html"; $env:K6_WEB_DASHBOARD_PERIOD="5s"; k6 run tests/load-test.js
$env:K6_WEB_DASHBOARD="true"; $env:K6_WEB_DASHBOARD_EXPORT="tests/spike-test-report.html"; $env:K6_WEB_DASHBOARD_PERIOD="5s"; k6 run tests/spike-test.js
