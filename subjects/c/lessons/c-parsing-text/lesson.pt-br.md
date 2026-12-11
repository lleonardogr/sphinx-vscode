## Em resumo

Nos desafios, leia uma linha com `fgets(buffer, sizeof buffer, stdin)`: ele para na quebra de linha ou quando o buffer enche, então nunca escreve depois do fim. Ele **mantém** o `'\n'`, que você costuma tirar com `buffer[strcspn(buffer, "\n")] = '\0';` (`strcspn` dá o índice do primeiro `'\n'`, ou o tamanho quando não há nenhum). Abaixo, a linha "digitada" está escrita direto.

<!-- readings -->

## 1. Lendo uma linha com segurança

```c
char line[32] = "Ada Lovelace\n";       // o que o fgets deixaria
printf("antes:  [%s]\n", line);
line[strcspn(line, "\n")] = '\0';
printf("depois: [%s]\n", line);
```

🧪 **Experimente:** tire o `\n` do texto inicial e rode: o `strcspn` devolve o tamanho, então nada quebra.

## Pratique

- Impressora de etiquetas
- Campos de CSV
- Quebra de linha
