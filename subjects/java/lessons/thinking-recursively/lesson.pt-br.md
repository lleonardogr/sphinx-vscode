## Em resumo

Um método **recursivo** chama a si mesmo, cada vez com uma versão menor do problema. Para dizer "hip" 3 vezes, diga uma vez e depois diga mais 2 vezes; para dizer 0 vezes, não faça nada. Essa última parte, pequena o bastante para responder sem outra chamada, é o **caso base**, e é ela que faz as chamadas pararem.

<!-- readings -->

![binary(13) chama binary(6), binary(3) e binary(1); o caso base devolve "1" e cada chamada acrescenta um dígito na volta: "11", "110", "1101"](recursion-steps.pt-br.svg)

## 1. Um método que chama a si mesmo

```java
void cheer(int times) {
    if (times == 0) {              // caso base: não sobrou nada
        IO.println("urra!");
        return;
    }
    IO.println("hip " + times);
    cheer(times - 1);              // o mesmo problema, um a menos
}

void main() {
    cheer(3);
}
```

🧪 **Experimente:** troque de lugar as linhas `IO.println("hip " + times);` e `cheer(times - 1);`: por que os números saem na ordem contrária, e só depois que as chamadas acabam? Depois tire o caso base e rode: o `StackOverflowError` quer dizer que as chamadas nunca pararam.

## Pratique

- Fatorial recursivo
- Soma dos dígitos recursiva
