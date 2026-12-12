## Em resumo

Velocidades de rede são em **bits** por segundo (Mbps, com b minúsculo), enquanto arquivos são em **bytes** (MB, B maiúsculo). Divida por 8 para comparar: uma conexão de 100 Mbps move no máximo 12,5 MB por segundo, e na prática um pouco menos.

Um número maior que 255 ocupa vários bytes, guardados numa de duas ordens. O **big-endian** põe o byte mais significativo primeiro, como escrevemos os números; o **little-endian** põe o menos significativo primeiro. Processadores Intel e ARM e muitos formatos de arquivo são little-endian; os protocolos de rede são big-endian. Os slides separam 300 = `0x012C` dos dois jeitos.

<!-- readings -->

![O número 300, 0x012C, guardado em big-endian como 01 2C e em little-endian como 2C 01, e lido de volta como 44 + 1 × 256](endianness-steps.pt-br.svg)

## 1. Bits por segundo e bytes

```java
double megabitsPerSecond = 100;
double fileMegabytes = 700;
double seconds = fileMegabytes * 8 / megabitsPerSecond;
IO.println(String.format("%.0f MB a %.0f Mbps: cerca de %.0f segundos", fileMegabytes, megabitsPerSecond, seconds));
```

🧪 **Experimente:** quanto tempo um jogo de 4 GB leva a 300 Mbps? E se alguém esquecer o × 8?

## Pratique

- Tempo de download
- Lendo o cabeçalho de um BMP
