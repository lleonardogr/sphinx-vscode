# Your First Class

A **class** is a blueprint, and an **object** is something built from it. Create a class `Person` and use it to introduce several people.

The class needs:

- two **fields**: `string name` and `int age`
- a **constructor** `Person(string name, int age)` that stores the values
- a **method** `string Introduce()` that returns `Hi, I'm <name> and I'm <age> years old.`

**Input**

- Line 1: the number of people `n`
- Next `n` lines: a name (one word) and an age

**Output**

One introduction per person.

**Things to know**

- In C#, class members are **private** by default: write `public` on the constructor and on the methods other code calls.
- A constructor has the class's name and no return type: `public Person(string name, int age)`.
- `this.name` is the field; plain `name` is the parameter with the same name.
- In a file with top-level statements, classes go **after** the statements.
