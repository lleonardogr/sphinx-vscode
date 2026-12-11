## Em resumo

Nenhum método de String muda a própria String. `toUpperCase()`, `trim()` ou `replace(...)` **devolvem uma String nova**, e a original continua como estava. Para guardar o resultado, atribua: `name = name.trim();`. Os slides mostram os objetos novos aparecendo no heap.

Compare as letras de duas Strings com `equals`, nunca `==` (que pergunta se são o mesmo objeto). `equalsIgnoreCase` ignora maiúsculas e minúsculas. `a.compareTo(b)` as coloca em ordem de dicionário: negativo quando `a` vem antes, 0 quando são iguais, positivo quando `a` vem depois.

<!-- readings -->

![toUpperCase e + criam novos objetos String no heap; as variáveis passam a apontar para os novos e o texto antigo fica para trás](string-memory-steps.pt-br.svg)

## 1. Uma String nunca muda

```java
String s = "java";
s.toUpperCase();                 // resultado jogado fora
IO.println(s);
String loud = s.toUpperCase();   // guardado em outra variável
IO.println(s + " " + loud);
s = s + "!";                     // s agora aponta para uma String nova
IO.println(s);
```

🧪 **Experimente:** chame `s.replace('a', 'o')` numa linha sozinha e imprima `s`. Depois guarde o resultado para a mudança valer.

## Pratique

- Iniciais
- Letras iniciais maiúsculas
