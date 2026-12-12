## Em resumo

O `int` do Java usa 32 bits, de −2.147.483.648 a 2.147.483.647. Quando um resultado não cabe, os bits a mais são descartados e ele **dá a volta**: `Integer.MAX_VALUE + 1` é `Integer.MIN_VALUE`, sem erro. O `Math.addExact` lança uma exceção no lugar, e o `long` dá 64 bits de espaço.

Depois da vírgula binária, as posições valem ½, ¼, ⅛, … então 0,5 e 0,25 são exatos, mas **0,1 se repete para sempre** em binário, como 1/3 no decimal. Um `double` guarda o valor mais próximo que consegue, em 64 bits: um sinal, um expoente e uma fração de 52 bits, cerca de 15 a 17 dígitos significativos. Aparecem erros pequenos, e eles se somam.

<!-- readings -->

## 1. O estouro dá a volta

```java
IO.println(Integer.toBinaryString(-5));     // os 32 bits de -5
IO.println((byte) 200);                     // 200 não cabe num byte
IO.println(Integer.MAX_VALUE + 1);          // dá a volta
IO.println(Math.abs(Integer.MIN_VALUE));    // uma surpresa
```

🧪 **Experimente:** explique a última linha: por que o `Math.abs` não consegue deixar o MIN_VALUE positivo? Depois tente `Math.addExact(Integer.MAX_VALUE, 1)`.

## Pratique

- Detector de overflow
- Frações em binário
