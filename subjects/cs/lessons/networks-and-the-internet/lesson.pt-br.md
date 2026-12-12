## Em resumo

A internet nunca manda um arquivo de uma vez. Ela corta os dados em **pacotes** de cerca de 1500 bytes, cada um com um **cabeçalho** (de onde vem e para onde vai) e um pedaço dos dados. Os **roteadores** passam cada pacote um salto mais perto do destino; os pacotes podem seguir caminhos diferentes e chegar fora de ordem.

Todo dispositivo tem um **endereço IP**: 4 bytes escritos como `192.168.1.130`, que para o computador são um único número de 32 bits. Um **prefixo** como `/26` diz quantos desses bits identificam a **rede**; o resto numera os **hosts** dentro dela.

![O endereço 192.168.1.130/26 dividido em bits de rede e de host](prefix.pt-br.svg)

Todos os bits de host 0 é o **endereço de rede**, todos 1 é o **endereço de broadcast**, e os endereços do meio são para os dispositivos. Um roteador escolhe para onde mandar um pacote pelo **maior prefixo** da sua tabela que corresponde ao destino.

Por cima do IP, o **TCP** numera os dados, confirma o que chegou e reenvia o que se perdeu, para que páginas e arquivos cheguem completos e em ordem. O **UDP** pula tudo isso, o que serve para chamadas de vídeo e jogos, em que um pacote atrasado não serve para nada. Antes de conectar, seu computador pergunta ao **DNS** o endereço de um nome como `example.com`. Depois o navegador abre uma conexão TCP e manda um pedido **HTTP**: `GET /index.html HTTP/1.1`.

<!-- readings -->

## 1. Pacotes

```java
int payload = 1460; // bytes de dados num pacote típico de 1500 bytes, depois de 40 bytes de cabeçalhos
for (long size : new long[] {1_000, 100_000, 5_000_000}) {
    long packets = (size + payload - 1) / payload; // arredondado para cima
    IO.println(String.format("%,10d bytes: %,6d pacotes", size, packets));
}
```

🧪 **Experimente:** quantos pacotes um vídeo de 700 MB precisa? Que fração de todos os bytes enviados são cabeçalhos?

## Pratique

- Endereço IPv4 válido
