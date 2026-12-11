## Em resumo

Bits não têm sinal de menos, então os computadores usam o **complemento de dois**: num byte, o bit mais à esquerda vale **−128** em vez de +128, e os outros mantêm seus valores. `11111011` é −128 + 64 + 32 + 16 + 8 + 2 + 1 = −5. Um byte então guarda de −128 a 127, e a soma binária comum continua funcionando com números negativos.

Para negar um número em complemento de dois, **inverta todos os bits e some 1**: 5 é `00000101`, invertido `11111010`, mais 1 é `11111011`, que é −5. Os slides mostram cada passo. Fazer duas vezes devolve o número.

<!-- readings -->

![Negando 5 num byte: inverta 00000101 para 11111010, some 1 para obter 11111011, que é -128 + 123 = -5](negate-steps.pt-br.svg)

## 1. Complemento de dois

```java
for (int v : new int[] {5, -5, 127, -128, -1}) {
    String bits = String.format("%8s", Integer.toBinaryString(v & 0xFF)).replace(' ', '0');
    IO.println(String.format("%5d = %s", v, bits));
}
IO.println((byte) 0b11111011);
```

🧪 **Experimente:** por que −1 é tudo uns? Some 1 a `11111111` à mão: o que acontece com o "vai um"?

## Pratique

- Complemento de dois
- Lendo um byte com sinal
