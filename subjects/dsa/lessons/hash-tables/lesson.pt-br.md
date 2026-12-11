## Em resumo

Uma **tabela hash** acha uma chave mais ou menos no mesmo tempo, quantas chaves ela tiver. Uma **função hash** transforma a chave num número, o **hash code**, e a tabela o usa para escolher um **balde**, como `índice = hash % baldes`. Duas chaves podem cair no mesmo balde, uma **colisão**: cada balde guarda uma listinha, e quando a tabela fica cheia demais ela dobra o número de baldes. Os slides inserem algumas chaves.

No Java, `HashMap` e `HashSet` chamam o `hashCode()` da chave para achar o balde e o `equals()` para comparar dentro dele, então os dois precisam concordar: chaves iguais precisam de hash codes iguais. Uma classe que sobrescreve só o `equals` quebra o conjunto; um record escreve os dois para você.

<!-- readings -->

![As chaves 12, 7, 15 e 9 vão para o balde chave % 5; 12 e 7 colidem no balde 2, e uma busca só procura nesse balde](bucket-steps.pt-br.svg)

## 1. Hash codes e baldes

```java
IO.println("\"Aa\".hashCode() = " + "Aa".hashCode());
IO.println("\"BB\".hashCode() = " + "BB".hashCode());

int[] baldes = new int[16];
Random random = new Random(4);
for (int i = 0; i < 1000; i++) {
    String palavra = "palavra" + random.nextInt(1_000_000);
    baldes[Math.floorMod(palavra.hashCode(), 16)]++;
}
IO.println("palavras por balde: " + Arrays.toString(baldes));
```

🧪 **Experimente:** troque 16 baldes por 7: as contagens continuam equilibradas? Por que "Aa" e "BB" colidem?

## Pratique

- Tabela hash
