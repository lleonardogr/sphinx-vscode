## Em resumo

Cada `+=` numa string copia o texto todo para uma nova, o que fica lento em laços longos. Um `StringBuilder` (`using System.Text;`) mantém um único espaço que cresce: `Append` adiciona, `Length` é o tamanho atual, e `ToString()` dá a string final. `Append` devolve o próprio builder, então as chamadas se encadeiam.

<!-- readings -->

## 1. StringBuilder

```csharp
using System.Text;

var sb = new StringBuilder();
string text = "aaabbc";
int count = 1;
for (int i = 1; i <= text.Length; i++)
{
    if (i < text.Length && text[i] == text[i - 1])
    {
        count++;
    }
    else
    {
        sb.Append(text[i - 1]).Append(count);
        count = 1;
    }
}
Console.WriteLine(sb.ToString());
```

🧪 **Experimente:** mude `text` para `"abc"`: o texto "comprimido" fica maior. Compare `sb.Length` com `text.Length`.

## Pratique

- Verificador de senha
- Anagramas
- Compressão de texto
