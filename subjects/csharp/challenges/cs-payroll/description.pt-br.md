# Folha de pagamento (polimorfismo)

Uma empresa paga três tipos de funcionários de jeitos diferentes:

| Tipo | Entrada | Pagamento |
|------|---------|-----------|
| assalariado | `salaried NAME MONTHLY` | o salário mensal |
| horista | `hourly NAME RATE HOURS` | `RATE` por hora; cada hora acima de 160 paga `1,5 × RATE` |
| comissionado | `commission NAME BASE SALES PERCENT` | `BASE` mais `PERCENT`% de `SALES` |

`Employee` e `Salaried` estão prontos. Crie `Hourly` e `Commissioned` e imprima a folha:

```
Ana (Salaried): 5000.00
Bruno (Hourly): 4375.00
Carla (Commissioned): 3500.00
Total payroll: 12875.00
Top earner: Ana
```

**Entrada**

- Linha 1: `n`, o número de funcionários (pelo menos 1)
- Depois, `n` linhas como na tabela

**Saída**

Uma linha por funcionário na ordem da entrada, depois o total e quem ganha mais (o primeiro, se houver empate). Os valores têm duas casas decimais.

**O que você precisa saber**

- Dinheiro em C# costuma ser `decimal`: ele guarda dígitos de base 10 exatos, então `308.625` é mesmo `308.625` e `{pay:F2}` arredonda para cima, `308.63`, como num recibo. Um `double` guarda um número binário logo abaixo e imprimiria `308.62`. Literais decimal terminam em `m`: `1.5m`.
- `Name` é uma propriedade só de leitura definida pelo construtor de `Employee`; as subclasses a passam com `: base(name)`.
- Cada subclasse escreve `public override string Type()` e `public override decimal Pay()`.
- O laço nunca pergunta que tipo de funcionário é (`is Hourly`): cada objeto sabe calcular o próprio pagamento.
