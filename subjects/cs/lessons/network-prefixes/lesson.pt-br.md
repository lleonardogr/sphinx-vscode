## Em resumo

Um **prefixo** como `/26` diz quantos dos 32 bits nomeiam a **rede**; o resto numera os **hosts** nela. Todos os bits de host em 0 é o **endereço de rede**, todos em 1 é o **endereço de broadcast**, e os endereços entre eles são para os dispositivos, então um `/26` tem 2⁶ − 2 = 62. Os slides separam um endereço.

Um roteador escolhe para onde mandar um pacote pelo **prefixo mais longo** da sua tabela que bate com o destino: uma rede mais específica ganha de uma geral, e `0.0.0.0/0`, a **rota padrão**, bate com tudo.

Em cima do IP, o **TCP** numera os dados, confirma o que chegou e reenvia o que se perdeu, então páginas e arquivos chegam completos e em ordem. O **UDP** pula tudo isso, o que combina com chamadas de vídeo e jogos, em que um pacote atrasado não serve mais. Abaixo, os pacotes chegam embaralhados, e os números de sequência do TCP os põem de volta em ordem. O TCP numera **bytes**, não pacotes: o número de cada pacote é a posição do seu primeiro byte, então `"He"` ocupa os bytes 1 e 2 e o pacote seguinte começa no byte 3:

<!-- readings -->

![Para 192.168.1.130/26 os dois primeiros bits do último byte nomeiam a rede: rede .128, broadcast .191, dispositivos .129 a .190](subnet-steps.pt-br.svg)

## 1. Redes e prefixos

```java
for (int prefix = 22; prefix <= 30; prefix++) {
    long addresses = 1L << (32 - prefix);
    IO.println(String.format("/%d: %,5d endereços, %,5d para dispositivos", prefix, addresses, addresses - 2));
}
```

🧪 **Experimente:** que prefixo atende um escritório de 100 dispositivos com o menor desperdício? O que `/31` e `/32` têm de especial?

## Pratique

- Lendo um pedido HTTP
- Calculadora de sub-rede
- Tabela de roteamento
