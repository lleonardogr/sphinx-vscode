## Em resumo

O `&&` para no primeiro `false`, e o `||` para no primeiro `true`: o resto nem é avaliado. Isso se chama **curto-circuito**, e protege testes que falhariam, como dividir por zero.

Para `String`s, o `==` pergunta se as duas variáveis apontam para **o mesmo objeto** na memória, não se têm as mesmas letras. Dois textos com letras iguais podem ser objetos diferentes, como acontece com um texto digitado pelo usuário. Para comparar as letras, use `equals`, ou `equalsIgnoreCase` para ignorar maiúsculas e minúsculas.

<!-- readings -->

## 1. Combinando condições: &&, || e !

```java
int age = 20;
boolean student = true;
IO.println(age >= 18 && student);   // as duas são verdadeiras
IO.println(age < 12 || student);    // uma basta
IO.println(!student);               // invertido

int count = 0;
int total = 50;
if (count != 0 && total / count > 5) {
    IO.println("média acima de 5");
} else {
    IO.println("sem dados, ou média pequena");
}
```

🧪 **Experimente:** ponha `student` em `false` e preveja as três primeiras linhas. Depois apague `count != 0 && ` do `if` e rode: a divisão por zero quebra, porque nada mais a impede.

## Pratique

- O maior de três
- Ano bissexto
- Classificador de triângulos
- Custo do frete
