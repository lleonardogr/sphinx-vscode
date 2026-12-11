## Em resumo

As portas também fazem contas. Somar dois bits dá um bit de **soma**, que é exatamente o XOR, e um bit de **vai-um**, que é exatamente o AND: isso é um **meio somador**. Encadeie somadores, passando cada vai-um para a próxima coluna, e você soma números inteiros, que é o que a unidade aritmética da CPU faz.

Uma **porta lógica** recebe bits e devolve um bit. **AND** dá 1 só quando as duas entradas são 1, **OR** quando pelo menos uma é, **XOR** quando são diferentes, e **NOT** inverte a entrada. No Java, `&&`, `||` e `!` trabalham com `boolean`s, enquanto `&`, `|` e `^` também trabalham com bits:

<!-- readings -->

## 1. Portas lógicas

```java
IO.println("a b | AND OR XOR");
for (int a = 0; a <= 1; a++) {
    for (int b = 0; b <= 1; b++) {
        IO.println(a + " " + b + " |  " + (a & b) + "   " + (a | b) + "   " + (a ^ b));
    }
}
```

🧪 **Experimente:** acrescente uma coluna NAND, `1 - (a & b)`. Qual linha é o único 0? (Toda outra porta pode ser montada só com NAND.)

## Pratique

- Bit de paridade
- Somador com propagação de vai-um
