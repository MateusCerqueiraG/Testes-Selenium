# Relatório de Testes Automatizados - Sistema de Peças

## 1. Resumo
Este documento apresenta os resultados dos testes automatizados realizados utilizando Selenium e Java (JUnit), com o objetivo de validar as principais funcionalidades do sistema e compor portfólio técnico em Quality Assurance (QA).

## 2. Detalhes do Ambiente
| Componente | Informação |
| :--- | :--- |
| **Browser / OS** | Chrome / Windows 11 |
| **Framework** | Selenium WebDriver |
| **Linguagem** | Java |
| **Runner** | JUnit / Test Runner for Java |

## 3. Resumo da Execução
Abaixo, a tabela consolidada com o status de cada caso de teste executado:

| ID | Caso de Teste | Status |
| :--- | :--- | :--- |
| 3.1 | Login Válido | Sucedido |
| 3.2 | Login Inválido | Sucedido |
| 3.3 | Login Vazio | Sucedido |
| 3.4 | Criar Pedido | Sucedido |
| 3.5 | Abrir Modal | Sucedido |

## 4. Detalhamento dos Resultados

### 3.1 Login Válido
- **Objetivo:** Fazer login com dados válidos.
- **Resultado esperado:** O sistema deve permitir que o usuário realize o login com sucesso e acesse a aplicação.
- **Status:** [Sucedido]

### 3.2 Login Inválido
- **Objetivo:** Realizar tentativa de login utilizando credenciais inválidas.
- **Resultado esperado:** O sistema não deve permitir o login e deve exibir mensagem de erro informando que o login é inválido.
- **Status:** [Sucedido]

### 3.3 Login Vazio
- **Objetivo:** Realizar tentativa de login com os campos de autenticação em branco.
- **Resultado esperado:** O sistema deve solicitar o preenchimento de todos os campos obrigatórios.
- **Status:** [Sucedido]

### 3.4 Criar Pedido
- **Objetivo:** Realizar login no sistema e efetuar a criação de um pedido com sucesso.
- **Resultado esperado:** O pedido deve ser criado com sucesso, com exibição de mensagem de confirmação.
- **Status:** [Sucedido]

### 3.5 Abrir Modal
- **Objetivo:** Acessar a lista de pedidos após o login.
- **Resultado esperado:** Ao clicar em "Ver pedidos", a janela contendo a lista de pedidos deve ser exibida corretamente.
- **Status:** [Sucedido]

## 5. Conclusão
Os testes automatizados foram executados com sucesso, atingindo **100% de taxa de aprovação** (5/5). Todas as funcionalidades testadas estão em conformidade com os requisitos definidos, garantindo a estabilidade das operações básicas de login e gestão de pedidos.