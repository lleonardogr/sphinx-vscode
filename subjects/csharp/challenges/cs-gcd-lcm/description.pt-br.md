# MDC e MMC

O **máximo divisor comum** (MDC) de dois números é o maior número que divide os dois. O **mínimo múltiplo comum** (MMC) é o menor número que os dois dividem. Para `12` e `18`, o MDC é `6` e o MMC é `36`.

Escreva dois métodos, e faça `Lcm` **usar** `Gcd`:

```csharp
int Gcd(int a, int b)
long Lcm(int a, int b)
```

**Entrada**

- Linha 1: `t`, o número de pares
- Depois, `t` linhas com dois inteiros positivos `a b` (até 2.147.483.647)

**Saída**

Para cada par: `GCD = 6, LCM = 36`

**O que você precisa saber**

- Algoritmo de Euclides: o MDC de `a` e `b` é o MDC de `b` e `a % b`, e o MDC de `a` e `0` é `a`.
- `a × b = MDC × MMC`, então `MMC = a / MDC × b`. Dividir antes deixa os números menores.
- Dois `int` perto de 2 bilhões, multiplicados, passam do limite do `int`: `(long)a` faz a conta usar `long`.
- Um método chamando outro é como programas maiores são montados com pedaços pequenos.
