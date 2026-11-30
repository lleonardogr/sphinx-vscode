# Classe Retângulo

Objetos juntam **dados** (atributos) com **comportamento** (métodos). Crie uma classe `Rectangle` que sabe responder perguntas sobre si mesma.

A classe precisa de:

- atributos `int width` e `int height`, e um construtor `Rectangle(int width, int height)`
- `int Area()`: largura × altura
- `int Perimeter()`: 2 × (largura + altura)
- `bool IsSquare()`: `true` quando a largura é igual à altura

**Entrada**

- Linha 1: a quantidade de retângulos `n`
- Próximas `n` linhas: `largura altura`

**Saída**

Para cada retângulo:

```
Area: 12, Perimeter: 14, Square: false
```

**O que você precisa saber**

- Métodos dentro de uma classe podem usar os atributos dela sem recebê-los como parâmetros.
- Atributos `readonly` só podem ser definidos no construtor, então um retângulo nunca muda de tamanho.
- O C# imprime um `bool` como `True` ou `False`; o código de cima o transforma em `true` ou `false`.
