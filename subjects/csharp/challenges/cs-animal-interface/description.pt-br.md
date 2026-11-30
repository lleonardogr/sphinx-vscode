# Animais (interfaces)

Uma **interface** é um contrato: ela lista métodos que uma classe promete ter, sem dizer como eles funcionam.

Crie uma interface `IAnimal` com dois métodos, `string Name()` e `string Sound()`, e quatro classes que a **implementam** (no C#, nomes de interface começam com `I`):

| Classe | Name() | Sound() |
|--------|--------|---------|
| Dog    | dog    | Woof    |
| Cat    | cat    | Meow    |
| Cow    | cow    | Moo     |
| Duck   | duck   | Quack   |

Guarde os animais em um array `IAnimal[]` e depois percorra o array, deixando cada um falar.

**Entrada**

- Linha 1: a quantidade de animais `n`
- Linha 2: `n` tipos de animal (`dog`, `cat`, `cow` ou `duck`)

**Saída**

Para cada animal, na ordem:

```
The dog says Woof!
```

**O que você precisa saber**

- Uma interface lista métodos sem corpo; uma classe que a implementa (`class Dog : IAnimal`, o `implements` do Java) precisa escrever todos como `public`.
- Um array `IAnimal[]` guarda qualquer classe que implemente `IAnimal`.
- O C# nomeia interfaces com um `I` na frente: `IAnimal`, `IComparable`, `IEnumerable`.
