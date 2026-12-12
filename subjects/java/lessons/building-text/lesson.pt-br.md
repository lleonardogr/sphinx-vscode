## Em resumo

Como uma String nunca muda, `texto = texto + pedaço` num laço cria uma String nova a cada volta. Um `StringBuilder` é uma String que **pode** mudar: `append` acrescenta no fim, e `toString()` devolve a String final. Use-o quando montar um texto pedaço por pedaço.

<!-- readings -->

## 1. Montando texto com StringBuilder

```java
StringBuilder sb = new StringBuilder();
for (int i = 1; i <= 5; i++) {
    if (i > 1) {
        sb.append(", ");
    }
    sb.append(i);
}
String result = sb.toString();
IO.println(result);
```

🧪 **Experimente:** tire o `if` e veja a vírgula a mais no começo. Depois monte `"1 4 9 16 25"`, os quadrados.

## Pratique

- Verificador de senha
- Anagramas
- Compressão de texto
