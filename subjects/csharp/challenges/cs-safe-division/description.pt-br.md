# Divisão segura (try / catch)

Quando algo dá errado enquanto o programa roda, o C# **lança uma exceção**. Se ninguém capturar, o programa para com erro. Um `try` / `catch` deixa você tratar o problema e continuar.

Divida pares de números inteiros. A divisão por zero não pode derrubar o programa:

```
10 / 2 = 5
Cannot divide by zero
-9 / 4 = -2
```

**Entrada**

- Linha 1: `t`, o número de pares
- Depois, `t` linhas com dois inteiros `a b`

**Saída**

`a / b = resultado` (divisão inteira), ou `Cannot divide by zero`.

**O que você precisa saber**

- Dividir um `int` por zero lança uma `DivideByZeroException`.
- `try { … } catch (DivideByZeroException e) { … }`: se algo dentro do `try` lança essa exceção, o resto do `try` é pulado e o bloco `catch` roda.
- Não teste `b == 0` aqui: a ideia é deixar a exceção acontecer e capturá-la.
