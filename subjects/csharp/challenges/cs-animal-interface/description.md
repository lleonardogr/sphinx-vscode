# Animals (Interfaces)

An **interface** is a contract: it lists methods that a class promises to have, without saying how they work.

Create an interface `IAnimal` with two methods, `string Name()` and `string Sound()`, and four classes that **implement** it (C# interface names start with `I`):

| Class | Name() | Sound() |
|-------|--------|---------|
| Dog   | dog    | Woof    |
| Cat   | cat    | Meow    |
| Cow   | cow    | Moo     |
| Duck  | duck   | Quack   |

Store the animals in an `IAnimal[]` array, then loop over it and let each one speak.

**Input**

- Line 1: the number of animals `n`
- Line 2: `n` animal types (`dog`, `cat`, `cow` or `duck`)

**Output**

For each animal, in order:

```
The dog says Woof!
```

**Things to know**

- An interface lists methods without bodies; a class that implements it (`class Dog : IAnimal`, Java's `implements`) must write all of them as `public`.
- An `IAnimal[]` array can hold any class that implements `IAnimal`.
- C# names interfaces with an `I` in front: `IAnimal`, `IComparable`, `IEnumerable`.
