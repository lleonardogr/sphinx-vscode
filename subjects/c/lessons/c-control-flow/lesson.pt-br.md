## Em resumo

A aritmética funciona como no Java: `int / int` descarta as casas decimais (`7 / 2` é `3`), `%` é o resto, e `(double)` converte. Um `char` é um número pequeno, o código do caractere: `'A' + 2` é o código de `'C'`, e `c - '0'` transforma o caractere `'7'` no número 7. Imprima com `%c` para ver o caractere, ou `%d` para ver o código.

<!-- readings -->

## 1. Aritmética, e chars como números

```c
printf("%d %d %.1f\n", 7 / 2, 7 % 2, (double) 7 / 2);
char c = 'A';
printf("%c tem código %d\n", c, c);
printf("%c\n", c + 2);
char digit = '7';
printf("como número: %d\n", digit - '0');
```

🧪 **Experimente:** imprima as letras de `'a'` a `'z'` com um laço `for (char ch = 'a'; ch <= 'z'; ch++)`. Quanto é `'a' - 'A'`?

## Pratique

- Códigos dos caracteres
- Hodômetro
- Dia do ano
- Calculadora de linha de comando
