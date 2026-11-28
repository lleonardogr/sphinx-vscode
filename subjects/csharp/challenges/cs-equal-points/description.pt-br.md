# Pontos iguais (Equals e GetHashCode)

`HashSet` e `Dictionary` decidem se dois objetos são "o mesmo" usando `Equals` e `GetHashCode`. A classe `Point` ainda não sobrescreve esses métodos, então dois pontos com as mesmas coordenadas contam como **diferentes**, e o programa abaixo dá respostas erradas.

Sobrescreva os dois métodos para que pontos com o mesmo `x` e `y` sejam iguais. O código que lê a entrada está pronto; para os pontos `(1, 2) (3, 4) (1, 2) (0, 0) (1, 2)` ele deve imprimir:

```
Points read: 5
Unique points: 3
Most repeated: (1, 2) x3
Contains (0, 0): true
```

**Entrada**

- Linha 1: `n` (1 a 1000)
- Depois, `n` linhas com dois inteiros `x y`

**O que você precisa saber**

- `public override bool Equals(object obj)` diz quando dois objetos são iguais; `obj is Point other` confere o tipo e dá um `Point` para comparar.
- `public override int GetHashCode()` precisa dar o mesmo número para objetos iguais: `HashCode.Combine(x, y)`.
- Sobrescreva **os dois**: um `HashSet` olha o hash code primeiro e só depois chama `Equals`.
- Um `record` escreveria os dois para você; aqui escreva você mesmo.
