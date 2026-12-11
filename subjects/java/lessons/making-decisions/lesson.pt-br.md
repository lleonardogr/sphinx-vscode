## Em resumo

Repare na diferença: um `=` sozinho **guarda** um valor numa variável (`age = 15`), enquanto `==` **pergunta** se dois valores são iguais.

A condição vai entre parênteses e precisa ser um `boolean`. O bloco vai entre chaves `{ }`. Quando a condição é `false`, o Java pula o bloco inteiro e segue para a linha depois dele.

<!-- readings -->

![Com age 70, o Java testa age < 12 (falso), depois age >= 65 (verdadeiro), roda esse bloco e pula o else](if-chain-steps.pt-br.svg)

## 1. Verdadeiro ou falso: comparando valores

```java
int age = 15;
IO.println(age >= 18);   // 15 é pelo menos 18?
IO.println(age < 18);
IO.println(age == 15);
IO.println(age != 15);

boolean adult = age >= 18;   // o resultado de uma comparação pode ser guardado, como qualquer valor
IO.println("adulto? " + adult);
```

🧪 **Experimente:** mude `age` para `18` e, **antes de rodar**, anote o que cada linha vai imprimir. Quais linhas mudam? Depois tente `17`.

## Pratique

- Par ou ímpar
- Calculadora de conceitos
