# Plano de Arquitetura e Funcionalidades do Site de Email Temporário

## 1. Visão Geral

O objetivo deste documento é detalhar a arquitetura e as funcionalidades essenciais para o desenvolvimento de um site de email temporário, utilizando a API do TempMail.lol. O site permitirá aos usuários gerar endereços de email temporários, receber e visualizar emails, e será implantado na plataforma Vercel.

## 2. Funcionalidades Principais

As seguintes funcionalidades serão implementadas:

*   **Geração de Endereço de Email Temporário**: Ao acessar o site, um novo endereço de email temporário será gerado automaticamente. O usuário também terá a opção de gerar um novo endereço manualmente.
*   **Exibição do Endereço de Email**: O endereço de email gerado será exibido de forma proeminente na interface do usuário.
*   **Cópia do Endereço de Email**: Um botão permitirá que o usuário copie facilmente o endereço de email para a área de transferência.
*   **Listagem de Emails Recebidos**: Uma seção exibirá todos os emails recebidos para o endereço temporário, incluindo remetente, assunto e data.
*   **Visualização de Conteúdo do Email**: Ao clicar em um email na lista, o usuário poderá visualizar o conteúdo completo do email.
*   **Atualização de Emails**: Um botão de atualização permitirá que o usuário verifique novos emails.

## 3. Arquitetura Técnica

### 3.1. Frontend

*   **Framework**: React.js (para uma interface de usuário reativa e modular).
*   **Gerenciamento de Estado**: Context API ou Redux (para gerenciar o estado da aplicação, como o endereço de email atual e a lista de emails).
*   **Estilização**: CSS Modules ou Styled Components (para garantir estilos encapsulados e manutenção fácil).
*   **Requisições HTTP**: `fetch` API ou `axios` (para interagir com a API do TempMail.lol).

### 3.2. Backend (API do TempMail.lol)

O site interagirá diretamente com a API do TempMail.lol para as seguintes operações:

*   **Criação de Caixa de Entrada**: `POST /v2/inbox/create` [1]
    *   Parâmetros: `domain` (opcional), `prefix` (opcional).
    *   Retorno: `address` (endereço de email), `token` (token da caixa de entrada).
*   **Busca de Emails**: `GET /v2/inbox/{token}/messages` [1] (Assumindo um endpoint similar para buscar mensagens, que será confirmado na fase de pesquisa da API).
    *   Parâmetros: `token` (token da caixa de entrada).
    *   Retorno: Lista de objetos de email.

### 3.3. Autenticação com a API

A API do TempMail.lol requer uma chave de API para acesso [1]. A chave fornecida pelo usuário (`API_KEY_TEMPMail`) será utilizada nas requisições HTTP para autenticação.

## 4. Fluxo de Usuário

1.  O usuário acessa o site.
2.  Um novo endereço de email temporário é gerado automaticamente usando a API do TempMail.lol.
3.  O endereço de email e um botão 

de cópia são exibidos.
4.  A cada poucos segundos (ou quando o usuário clica em 'Atualizar'), a API é consultada para novos emails.
5.  Os emails recebidos são exibidos em uma lista.
6.  O usuário pode clicar em um email para ver seu conteúdo detalhado.

## 5. Considerações de Deploy

O deploy será realizado na plataforma Vercel, aproveitando sua integração contínua e facilidade de uso para aplicações React. As variáveis de ambiente, como a `API_KEY_TEMPMail`, serão configuradas no Vercel para garantir a segurança e a flexibilidade do ambiente.

## 6. Referências

[1] [Documentação da API TempMail](https://tempmail.lol/pt/api#getting-started)

