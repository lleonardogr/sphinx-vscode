## Em resumo

`throw new AlgumaException("mensagem")` para o método ali mesmo. A exceção sobe por cada método que o chamou, terminando cada um, até um `try` com o `catch` certo tratá-la, como mostram os slides. Escolha um tipo que diga o que deu errado: `ArgumentException` para um argumento ruim, `InvalidOperationException` para "agora não".

<!-- readings -->

![Withdraw lança, então termina; Transfer não tem catch, então também termina; main tem um catch, trata a exceção e continua](throw-up-the-stack-steps.pt-br.svg)

## 1. throw

```csharp
foreach (string text in new[] { "25", "130" })
{
    try
    {
        Console.WriteLine($"aceita {ParseAge(text)}");
    }
    catch (ArgumentException e)
    {
        Console.WriteLine(e.Message);
    }
}

int ParseAge(string text)
{
    int age = int.Parse(text);
    if (age < 0 || age > 120)
    {
        throw new ArgumentException($"Out of range: {age}");
    }
    return age;
}
```

🧪 **Experimente:** acrescente `"abc"` ao array: que exceção é essa, e por que ela não é capturada? Acrescente um `catch` para ela.

## Pratique

- Saldo insuficiente (exceção própria)
