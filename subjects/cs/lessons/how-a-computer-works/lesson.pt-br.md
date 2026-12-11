## Em resumo

A CPU repete um ciclo, bilhões de vezes por segundo. Ela **busca** a instrução no endereço que está no **contador de programa** (PC), **decodifica** o que ela pede, **executa**, e move o PC para a próxima. Uma instrução de **salto** muda o PC: é assim que `if` e laços funcionam lá embaixo. Os slides rodam um programa minúsculo, passo a passo.

Uma CPU é, no fundo, um laço em volta de um `switch`: lê a instrução no PC, faz o que ela diz, avança. Esta máquina de brinquedo tem um registrador, o **acumulador**, e três instruções. Processadores de verdade têm centenas de instruções e dezenas de registradores, mas o laço é o mesmo.

<!-- readings -->

![Um programa de três instruções rodado passo a passo: o contador de programa avança e o acumulador vai de 0 a 5 e a 8](cpu-cycle-steps.pt-br.svg)

## 1. As quatro partes

```java
Runtime runtime = Runtime.getRuntime();
IO.println("Versão do Java:      " + System.getProperty("java.version"));
IO.println("Sistema operacional: " + System.getProperty("os.name") + " (" + System.getProperty("os.arch") + ")");
IO.println("Núcleos do processador: " + runtime.availableProcessors());
IO.println("Memória que a JVM pode usar: " + runtime.maxMemory() / (1024 * 1024) + " MiB");
IO.println("Armazenamento (primeiro disco): " + java.io.File.listRoots()[0].getTotalSpace() / (1024L * 1024 * 1024) + " GiB");
```

🧪 **Experimente:** compare a linha da memória com a RAM total do seu computador (nas configurações): a JVM fica só com uma parte. Qual linha é a CPU, qual é a RAM, e qual é o armazenamento? Entrada e saída não aparecem: qual dispositivo mostra estas linhas para você?

## Pratique

- Decodificador de instruções
- Máquina de pilha
