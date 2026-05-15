⚙️ Sistema de Peças

## 🏗️ Sobre o projeto
Este projeto é composto por uma aplicação web desenvolvida em Node.js, que serve como sistema de testes, e um conjunto de testes automatizados desenvolvidos com Selenium WebDriver em Java, com foco em práticas de QA e automação de testes. <br><br>
Na pasta `reports` estão disponíveis a documentação do projeto em formato `report.md` e em PDF, contendo uma breve descrição do sistema, além das screenshots das execuções dos testes automatizados.

## 👨‍💻 Tecnologias utilizadas

### Aplicação
- Node.js
- JavaScript

### Testes automatizados
- Java  
- Selenium WebDriver  
- JUnit  
- Maven  

## 📝 Pré-requisitos

Antes de executar o projeto, certifique-se de ter instalado:

- Java JDK 11 ou superior  
- Maven  
- Google Chrome atualizado  
- VsCode

## 🚀 Como rodar o projeto localmente
1. Clone o repositório
```
git clone https://github.com/MateusCerqueiraG/Testes-Selenium.git
cd sistema-pecas
```
2. Instale as dependências:
```
npm install
```
3. Inicie o servidor
```
node server.js
```
O servidor será iniciado em:
📍 http://localhost:3000

## 💻 Execução dos testes automatizados

1. Instale as dependências do projeto:
```bash
mvn clean install
```

1. Acesse o diretório `TESTES/sistema-pecas/src/test/`.
2. Localize o arquivo `TestAll`, responsável pela suíte de testes.
3. Execute a classe `TestAll`, que realiza a execução de todos os testes automatizados do projeto de forma centralizada.

## Autor
Mateus
