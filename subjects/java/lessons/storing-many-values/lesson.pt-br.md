## Em resumo

`steps.length` é o tamanho (sem parênteses, ao contrário do `length()` de uma String). `Arrays.toString(steps)` transforma o array num texto legível.

Cada valor tem um **índice**, de **0** até `length - 1`. `ages[0]` é o primeiro valor, e `ages[ages.length - 1]` o último. Use-o como uma variável: leia, ou ponha um valor novo com `=`. Um índice fora dessa faixa para o programa com uma `ArrayIndexOutOfBoundsException`.

<!-- readings -->

## 1. Um array: muitos valores com um nome só

```java
int[] steps = new int[7];
int[] ages = {15, 17, 16};
String[] names = {"Ana", "Bia", "Caio"};
IO.println(Arrays.toString(steps) + " tem " + steps.length + " valores");
IO.println(Arrays.toString(ages));
IO.println(Arrays.toString(names));
IO.println(ages);   // imprimir o array em si: só um código, não os valores
```

🧪 **Experimente:** crie um `double[]` com 3 preços e imprima. O que as caixas vazias de `new String[3]` guardam? (`null`: nenhum texto ainda.)

## Pratique

- Soma de um array
- Maior e menor
- Contar ocorrências
- Acima da média (for-each)
