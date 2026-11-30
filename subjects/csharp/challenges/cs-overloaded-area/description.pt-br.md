# Area() sobrecarregado

O C# deixa vários métodos terem o mesmo nome, desde que os **parâmetros** sejam diferentes. Isso se chama **sobrecarga**. Funciona para métodos dentro de uma classe (funções locais no código de nível superior não podem repetir o nome), então o código inicial tem uma `static class Shapes`. Complete os três métodos dela chamados `Area`:

| Chamada | Forma | Fórmula |
|---------|-------|---------|
| `Area(radius)` | círculo | `π × r²` |
| `Area(width, height)` | retângulo | `width × height` |
| `Area(a, b, c)` | triângulo de lados `a`, `b`, `c` | fórmula de Heron (abaixo) |

O código que lê a entrada está pronto: ele lê formas e chama `Shapes.Area` com um, dois ou três números.

**Entrada**

- Linha 1: `t`, o número de formas
- Depois, `t` linhas: `circle r`, `rectangle w h` ou `triangle a b c` (sempre válidas)

**Saída**

`Area of the circle: 12.57`, com duas casas decimais.

**O que você precisa saber**

- O C# escolhe qual `Area` rodar pelo número (e pelos tipos) dos argumentos.
- Métodos `static` pertencem à própria classe: chame como `Shapes.Area(2.0)`, sem objeto.
- **Fórmula de Heron:** com `s = (a + b + c) / 2`, a área é `√(s × (s − a) × (s − b) × (s − c))`. `Math.Sqrt` dá a raiz quadrada e `Math.PI` é π.
