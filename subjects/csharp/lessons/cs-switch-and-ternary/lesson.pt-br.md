## Em resumo

Quando um valor decide entre muitos casos, um **switch** fica mais claro que uma cadeia longa de `else if`. Um **switch como expressão** dá um valor: o valor testado vem primeiro, depois um braço por caso, e `_` pega o resto. O **operador ternário** escolhe entre dois valores: `condição ? seVerdadeiro : seFalso`.

```csharp
string name = day switch
{
    1 => "Monday",
    6 or 7 => "Weekend",
    _ => "Weekday",
};
string label = temp > 30 ? "Hot" : "Mild";
```

A instrução `switch` mais antiga usa rótulos `case 1:`, e cada caso precisa terminar com `break`.

**Cuidado:** um switch como expressão precisa de um braço para cada valor, então termine com `_ =>`.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `switch (d) { case 1 -> "Mon"; default -> "?"; }` | `d switch { 1 => "Mon", _ => "?" }` |
| `case 6, 7 ->` | `6 or 7 =>` |
| `default` | `_` num switch como expressão, `default:` numa instrução |
| o `case 1:` antigo pode continuar no próximo | nunca continua: cada `case` termina com `break` |
| `cond ? a : b` | `cond ? a : b` (igual) |
