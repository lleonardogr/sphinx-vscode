## Em resumo

O Java aplica uma porta aos 32 bits de um `int` de uma vez: `&`, `|`, `^` e `~`. Deslocar move os bits: `x << 1` dobra, e `x >> 1` corta pela metade, arredondando para baixo. Uma **máscara** escolhe bits: `1 << k` tem só o bit k ligado, então `n & (1 << k)` o testa, `n | (1 << k)` o liga, `n & ~(1 << k)` o desliga e `n ^ (1 << k)` o inverte. Os slides leem um bit com uma máscara.

Permissões de arquivo, cores e flags de rede guardam vários valores sim/não num número só. As permissões do Unix usam 3 bits cada para o dono, o grupo e os outros: ler (4), escrever (2) e executar (1), então `rwxr-x---` é 750 em octal.

<!-- readings -->

![A máscara 1 << 4 seleciona o bit 4 de 10110010: o AND com ela testa o bit, o AND com o inverso o desliga, dando 10100010](mask-steps.pt-br.svg)

## 1. Deslocamentos e máscaras

```java
int n = 0b1011_0010;
int k = 3;
IO.println("n:          " + Integer.toBinaryString(n));
IO.println("bit k ligado? " + ((n >> k) & 1));
IO.println("ligar:      " + Integer.toBinaryString(n | (1 << k)));
IO.println("desligar:   " + Integer.toBinaryString(n & ~(1 << k)));
IO.println("inverter:   " + Integer.toBinaryString(n ^ (1 << k)));
IO.println("n << 1:     " + Integer.toBinaryString(n << 1) + " = " + (n << 1));
```

🧪 **Experimente:** tente `k = 1` e `k = 7`. Depois calcule `-3 >> 1` e `-3 / 2`: por que são diferentes?

## Pratique

- Flags de permissão
- Registrador de 8 bits
