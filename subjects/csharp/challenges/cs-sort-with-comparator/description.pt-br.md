# Ordenar com uma comparação (lambdas)

Uma **lambda** é uma funçãozinha que você passa adiante como se fosse um valor: `(a, b) => a - b`. Um uso muito comum é dizer ao `Sort`, ou ao `OrderBy` do LINQ, **como** ordenar elementos.

Leia pessoas no formato `nome:idade` e imprima em duas ordens:

1. **Pela idade**, do mais novo para o mais velho; mesma idade, ordem alfabética.
2. **Pelo tamanho do nome**, do maior para o menor; mesmo tamanho, ordem alfabética.

Para `ana:19 bruno:17 carla:19 di:17`:

```
By age:
  17 bruno
  17 di
  19 ana
  19 carla
By name length:
  bruno
  carla
  ana
  di
```

**Entrada**

Uma linha de entradas `nome:idade` separadas por espaços (nomes em minúsculas).

**Saída**

Como acima, com dois espaços antes de cada entrada.

**O que você precisa saber**

- Uma lambda é escrita `parâmetros => resultado`: `p => p.Age` recebe uma pessoa e dá a idade. (O Java escreve `->`.)
- `OrderBy(chave)` ordena por uma chave, `ThenBy(chave)` desempata, e `OrderByDescending` inverte (o `Comparator.comparing(…).thenComparing(…)` do Java).
- `list.Sort((a, b) => …)` ordena a própria lista com uma lambda de comparação.
