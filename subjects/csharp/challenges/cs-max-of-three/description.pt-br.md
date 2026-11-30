# Maior de três (método)

Um **método** é um pedaço de código com nome que pode ser chamado várias vezes. Escreva o método `Max`, que recebe três números inteiros e **devolve** o maior.

```csharp
int Max(int a, int b, int c)
```

O código que lê a entrada está pronto: ele lê `t` linhas com três números cada e imprime `Max: ` seguido do que o seu método devolver.

**Entrada**

- Linha 1: `t`, o número de linhas a seguir
- Depois, `t` linhas com três inteiros `a b c`

**Saída**

`Max: x` para cada linha.

**O que você precisa saber**

- Um método declara o que devolve (`int`), o nome e os parâmetros: `int Max(int a, int b, int c)`.
- `return valor;` termina o método e entrega o valor a quem chamou.
- Num arquivo com instruções de nível superior, os métodos (chamados *funções locais*) podem vir depois das instruções que os usam. O C# os nomeia em PascalCase: `Max`, não `max`.
