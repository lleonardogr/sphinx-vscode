## Em resumo

Mudar uma variável a partir do próprio valor é tão comum que o Java tem atalhos: `total += 5` significa `total = total + 5` (também `-=`, `*=`, `/=`), e `count++` soma 1 (`count--` subtrai 1). Você vai usar isso o tempo todo em laços.

A `Math` traz cálculos prontos: `Math.round(x)` arredonda para o inteiro mais próximo (devolvendo um `long`), `Math.pow(a, b)` é a elevado a b, `Math.sqrt(x)` a raiz quadrada, `Math.abs(x)` a distância até zero, e `Math.max` / `Math.min` o maior ou o menor de dois valores.

<!-- readings -->

## 1. Atalhos: +=, ++ e --

```java
int total = 10;
total += 5;
IO.println(total);
total *= 2;
IO.println(total);
int count = 0;
count++;
count++;
count--;
IO.println(count);
```

🧪 **Experimente:** preveja os três números antes. Depois acrescente `total /= 4;` e imprima: o resultado é inteiro? Por quê?

### Experimente outro caso

Um grupo divide 17 moedas entre cinco pessoas. Preveja o quociente e o resto, depois mude o número de pessoas. Que relação os dois resultados precisam manter?

```java
int coins = 17, people = 5;
int each = coins / people, left = coins % people;
IO.println(each * people + left == coins);
```

## Pratique

- Celsius para Fahrenheit
- Conversor de tempo
- Dividir a conta
