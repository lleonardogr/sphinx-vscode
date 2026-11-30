## Em resumo

Um laço **while** repete enquanto a condição for verdadeira, testando-a antes de cada volta. Use-o quando não souber quantas voltas vai levar. `do { … } while (condição);` testa **depois** do corpo, então o corpo roda pelo menos uma vez.

```java
void main() {
    int n = Integer.parseInt(IO.readln());   // digamos 472
    while (n > 0) {
        IO.println("dígito " + n % 10);
        n /= 10;                             // descarta o último dígito
    }
    int tries = 0;
    do {
        tries++;
    } while (tries < 3);
    IO.println(tries + " tentativas");
}
```

`break` sai do laço na hora; `continue` pula para a próxima volta.

**Cuidado:** algo dentro do laço precisa mudar a condição, senão ele nunca termina.

<!-- readings -->
