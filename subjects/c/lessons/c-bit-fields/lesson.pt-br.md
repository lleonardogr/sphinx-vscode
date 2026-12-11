## Em resumo

Hardware e formatos de arquivo costumam empacotar vários números pequenos num inteiro só. Para ler um campo de w bits que começa no bit s: **desloque s para a direita** para trazê-lo para baixo, depois **faça AND com uma máscara de w uns** (`(1u << w) - 1`, como `0x3F` para 6 bits). Os slides fazem isso com `0xABCD`.

<!-- readings -->

![Para ler os bits 5 a 10 de 0xABCD, desloque 5 para a direita para trazê-los para baixo e faça AND com 0x3F para ficar com 6 bits: 011110, ou 30](shift-mask-steps.pt-br.svg)

## 1. Máscaras: lendo um campo de bits

```c
// Uma data em 16 bits, como os discos antigos guardavam: 7 bits para o ano (desde 1980), 4 para o mês, 5 para o dia.
uint16_t date = 0x5D7B;
unsigned day = date & 0x1F;
unsigned month = (date >> 5) & 0x0F;
unsigned year = 1980 + (date >> 9);
printf("%02u/%02u/%u\n", day, month, year);
```

🧪 **Experimente:** escreva à mão os 16 bits de outra data, como 1º de janeiro de 2000 (campo do ano 20, mês 1, dia 1), e confira que a célula a lê de volta.

## Pratique

- Cores RGB565
- Anatomia de um float
- CRC-32
