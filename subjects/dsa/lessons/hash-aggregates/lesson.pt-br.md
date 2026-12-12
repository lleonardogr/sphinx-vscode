## Em resumo

Tabelas hash substituem laços aninhados que perguntam "quantos?" ou "quais andam juntos?". **Contando:** `counts.merge(chave, 1, Integer::sum)`. **Agrupando** por uma chave escolhida: palavras com as mesmas letras ordenadas são anagramas, então as letras ordenadas são uma boa chave.

Um array de **somas de prefixo** guarda a soma dos i primeiros valores, então a soma de `a[i..j]` é `prefix[j + 1] − prefix[i]`, em O(1). Com um mapa das somas de prefixo vistas até agora, uma passada acha todo intervalo que soma um valor dado.

- **Uma função hash que manda muitas chaves para um balde** transforma a tabela numa lista lenta.
- **Sobrescrever `equals` sem `hashCode`:** chaves iguais acabam em baldes diferentes.
- **Mudar uma chave enquanto ela está no mapa:** ela fica no balde errado e não é mais encontrada.
- **Contar com a ordem de um `HashMap`:** use `TreeMap` ou `LinkedHashMap` quando a ordem importa.

<!-- readings -->

## 1. Contando e agrupando

```java
Map<String, List<String>> groups = new TreeMap<>();
for (String word : List.of("listen", "silent", "enlist", "stone", "tones", "cat")) {
    char[] letters = word.toCharArray();
    Arrays.sort(letters);
    groups.computeIfAbsent(new String(letters), k -> new ArrayList<>()).add(word);
}
groups.forEach((key, words) -> IO.println(key + " -> " + words));
```

🧪 **Experimente:** acrescente "act" e "notes". Qual seria a chave se você não ordenasse as letras?

## Pratique

- Grupos de anagramas
- Maior sequência
- Períodos do orçamento
