## Em resumo

Dois laços aninhados conferem cada **par** de itens. Começar o laço de dentro em `i + 1` confere cada par uma vez. Quando acha o que quer, o `break` sai só do laço de dentro: para parar os dois, dê um **rótulo** ao laço de fora (`search:`) e escreva `break search;`, ou use um sinalizador `boolean`.

<!-- readings -->

## 1. Conferindo pares, e saindo dos dois laços

```java
int[] prices = {12, 5, 30, 8, 20};
int budget = 28;
search:
for (int i = 0; i < prices.length; i++) {
    for (int j = i + 1; j < prices.length; j++) {
        if (prices[i] + prices[j] == budget) {
            IO.println("compre " + prices[i] + " e " + prices[j]);
            break search;            // sai dos dois laços
        }
    }
}
```

🧪 **Experimente:** troque `break search;` por `break;`: quantos pares aparecem agora? Depois tente um orçamento que nenhum par alcança.

## Pratique

- Primos até N
