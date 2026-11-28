# Formas (herança)

Com **herança**, várias classes compartilham uma classe mãe. A classe `abstract` `Shape` diz que toda forma tem um `Name()` e uma `Area()`, mas deixa cada subclasse decidir como calcular.

`Shape` e uma subclasse de exemplo, `Circle`, já estão escritas. Adicione:

- `class Square : Shape`: construída a partir de um lado, área = lado × lado
- `class Triangle : Shape`: construída a partir da base e da altura, área = base × altura / 2

Depois termine o código de cima. Como todo objeto é um `Shape`, a mesma linha de código consegue imprimir qualquer um deles. Isso se chama **polimorfismo**.

**Entrada**

- Linha 1: a quantidade de formas `n`
- Próximas `n` linhas: `circle <raio>`, `square <lado>` ou `triangle <base> <altura>`

**Saída**

Uma linha por forma com a área (2 casas decimais), e depois o total das áreas exatas:

```
Circle: 12.57
Square: 9.00
Total area: 21.57
```

**O que você precisa saber**

- `class Square : Shape` herda de `Shape` (o Java escreve `extends`).
- Um método `abstract` não tem corpo; cada subclasse precisa escrevê-lo com `override`.
- Uma variável `Shape` guarda qualquer subclasse, e chamar `shape.Area()` roda a versão da subclasse: isso é polimorfismo.
