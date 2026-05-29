# Permissa Pentester - Servidor de Assinatura e Verificação de PDF

Este servidor interno permite que a **Permissa Pentester** realize a assinatura digital e a verificação de integridade de documentos PDF, como termos de autorização de pentest.

## 🚀 Funcionalidades

*   **Assinatura Digital:** Adiciona um carimbo visual e um hash SHA-256 de integridade aos metadados do PDF.
*   **Verificação de Autenticidade:** Valida se o documento possui o selo de assinatura interna da empresa.
*   **Inspeção Detalhada:** Endpoint para consultar o hash, data de assinatura e outros metadados do arquivo.
*   **Interface Web:** Interface simples para facilitar o uso por qualquer colaborador.

## 📋 Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:
*   [Node.js](https://nodejs.org/) (Versão 16 ou superior)
*   npm (já vem com o Node)

## 🔧 Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/cyberJS7/validade-do-servidor.git
   cd validade-do-servidor
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Gere o certificado interno (necessário apenas na primeira vez):
   ```bash
   node src/generate-cert.js
   ```

## 🏃 Como Rodar

Inicie o servidor com o comando:
```bash
npm start
```
*Se preferir rodar manualmente sem o script do package.json:* `node src/server.js`

O servidor estará disponível em: **http://localhost:3000**

## 🛠️ Endpoints da API

### 1. Assinar Documento
**POST** `/sign`
*   **Payload:** `multipart/form-data` contendo o arquivo no campo `pdf`.
*   **Retorno:** O arquivo assinado para download.

### 2. Verificar Documento
**POST** `/verify`
*   **Payload:** `multipart/form-data` contendo o arquivo no campo `pdf`.
*   **Retorno:** JSON indicando se o documento é válido ou não.

### 3. Inspecionar Assinatura
**POST** `/inspect`
*   **Payload:** `multipart/form-data` contendo o arquivo no campo `pdf`.
*   **Retorno:** JSON com detalhes técnicos (Hash, Data, Título).

## 📄 Exemplo de Uso (cURL)

**Assinando um arquivo:**
```bash
curl -X POST -F "pdf=@meu_termo.pdf" http://localhost:3000/sign --output assinado.pdf
```

**Consultando detalhes:**
```bash
curl -X POST -F "pdf=@assinado.pdf" http://localhost:3000/inspect
```

## 🔒 Segurança

Este servidor foi projetado para uso **interno**. Ele utiliza um certificado autoassinado gerado localmente na pasta `certs/`. Certifique-se de não compartilhar o arquivo `.p12` fora da organização.

---
Desenvolvido para **Permissa Pentester**.
