# Celsius para Fahrenheit

Converta uma temperatura de Celsius para Fahrenheit usando a fórmula:

```
F = C × 9 / 5 + 32
```

**Entrada**

Um número decimal `C`.

**Saída**

As duas temperaturas com **uma** casa decimal, neste formato:

```
25.0 C = 77.0 F
```

**O que você precisa saber**

- Variáveis `double` guardam casas decimais. `double.Parse(texto)` transforma a linha lida num `double`.
- Com dois `int`, `/` descarta as casas decimais: `9 / 5` é `1`. Escreva `9.0 / 5`, ou multiplique o `double` antes: `celsius * 9 / 5`.
- `{valor:F1}` dentro de `$"…"` imprime uma casa decimal.
