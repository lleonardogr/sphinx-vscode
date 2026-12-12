## Em resumo

No decimal, cada posição vale **10 vezes** a da direita: 4705 é 4 × 1000 + 7 × 100 + 0 × 10 + 5. O 0 continua importando: ele mantém o 7 nas centenas. Qualquer base funciona do mesmo jeito: as posições são potências da base.

O **binário** usa a base 2: só os dígitos 0 e 1, com posições que valem 1, 2, 4, 8, 16, 32, 64, 128… Para ler um número binário, some os valores das posições que têm 1: `10110010` é 128 + 32 + 16 + 2 = 178. Contando em binário, o último bit troca toda vez, o seguinte a cada duas vezes, e assim por diante.

<!-- readings -->

![Convertendo 13 para binário dividindo por 2: os restos 1, 0, 1, 1 lidos de trás para a frente dão 1101](to-binary-steps.pt-br.svg)

## 1. Valor posicional

```java
int n = 4705;
int place = 1;
while (n > 0) {
    IO.println((n % 10) + " × " + place);
    n /= 10;
    place *= 10;
}
```

🧪 **Experimente:** tente 1000005: quantas linhas são impressas, e por que os zeros contam? Depois troque os três 10 (`% 10`, `/= 10` e `*= 10`) por 8: como fica 4705 na base 8?

## Pratique

- Binário para decimal
- Decimal para binário
