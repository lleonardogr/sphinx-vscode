## In short

Every `+=` on a string copies the whole text into a new one, which gets slow in long loops. A `StringBuilder` (`using System.Text;`) keeps one growing buffer: `Append` adds, `Length` is the current size, and `ToString()` gives the final string. `Append` returns the builder, so calls chain.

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

🧪 **Try it:** change `text` to `"abc"`: the "compressed" text is longer. Compare `sb.Length` with `text.Length`.

## Practice

- Password Checker
- Anagrams
- String Compression
