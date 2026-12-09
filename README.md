# Loot Box de Cachorros

## O que a página faz

Ao clicar em **Abrir pacote**, a página busca um cachorro aleatório na
[Dog CEO API](https://dog.ceo/api/breeds/image/random), espera a foto carregar
e revela uma carta com **foto**, **raça** e **raridade**
(Comum 70%, Raro 20%, Épico 8%, Lendário 2%). Enquanto o pacote abre, o botão
fica desabilitado e a carta treme.

## Como abrir

Abra o arquivo `index.html` em um navegador (não precisa de servidor nem de chave de API).
Use o console (F12) para ver erros técnicos.

## Testes de falha

> Preencham a coluna "Resultado observado" depois de testar no navegador.
> O comportamento esperado está descrito para conferência.

| # | Falha simulada | Como simular | Comportamento esperado | Resultado observado |
|---|----------------|--------------|------------------------|---------------------|
| 1 | Endereço inexistente | Trocar a URL por `https://dog.ceo/api/breed/xyz/images/random` | A API responde 404, `resposta.ok` é falso, o código lança erro e a mensagem "Não foi possível abrir o pacote: A API respondeu com erro HTTP 404..." aparece. Carta volta a ficar fechada e o botão é reabilitado. | |
| 2 | Sem rede | F12 > aba Rede > modo offline | `fetch` lança `TypeError`; aparece "Não foi possível conectar. Verifique sua internet...". Carta fechada, botão reabilitado. | |
| 3 | Demora | Trocar `TEMPO_LIMITE_MS` para `1` | `AbortSignal.timeout` gera `TimeoutError`; aparece "A API demorou demais para responder...". Carta fechada, botão reabilitado. | |

Após os testes, a URL e o timeout (8000 ms) foram devolvidos aos valores corretos.

## Arquivos

- `index.html`: estrutura da página
- `estilo.css`: visual da carta e das raridades
- `script.js`: lógica (fetch, extração da raça, sorteio de raridade, tratamento de erros)
