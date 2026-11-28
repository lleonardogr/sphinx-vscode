# Área e perímetro do retângulo

Leia a **largura** e a **altura** de um retângulo (elas podem ter casas decimais) e imprima a área e o perímetro com **exatamente duas casas decimais**.

**Entrada**

Uma linha com dois números decimais: `largura altura`.

**Saída**

```
Area: <largura * altura>
Perimeter: <2 * (largura + altura)>
```

**O que você precisa saber**

- Use `double` para números com casas decimais. `double.Parse(texto)` transforma um texto como `"2.5"` num `double`.
- `{area:F2}` dentro de uma string interpolada imprime o número com duas casas: `$"Area: {area:F2}"`.
