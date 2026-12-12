## Em resumo

Muitas classes só guardam dados. Um **record** escreve todo o código de costume para você a partir de uma linha: `record Song(String title, int seconds) {}` dá um construtor, os acessores `title()` e `seconds()`, um `toString` legível, e um `equals` e um `hashCode` que comparam os valores. Os campos dele não mudam depois da criação. Ainda dá para acrescentar métodos dentro das chaves.

<!-- readings -->

![Dois news criam dois objetos mesmo com valores iguais; atribuir compartilha um objeto; == compara objetos e equals compara valores](objects-memory-steps.pt-br.svg)

## 1. Records: classes para dados simples

```java
record Song(String title, int seconds) {
    String length() {
        return seconds / 60 + ":" + String.format("%02d", seconds % 60);
    }
}

void main() {
    Song intro = new Song("Intro", 95);
    IO.println(intro);
    IO.println(intro.title() + " dura " + intro.length());
}
```

🧪 **Experimente:** acrescente um campo `String artist` ao record e conserte a chamada `new Song(...)`. Depois tente `intro.seconds = 10;`: records não mudam.

### Um conjunto fechado de resultados de pagamento

Uma interface `sealed` lista os tipos que podem implementá-la. Cada record carrega os dados do seu caso. O `switch` extrai esses dados e precisa cobrir todos os tipos permitidos.

Preveja a mensagem de um pagamento recusado. Acrescente um terceiro tipo de resultado e use o diagnóstico do compilador para atualizar o switch.

```java
sealed interface Payment permits Approved, Declined {}
record Approved(int cents) implements Payment {}
record Declined(String reason) implements Payment {}

String label(Payment payment) {
    return switch (payment) {
        case Approved(int cents) -> "+" + cents;
        case Declined(String reason) -> reason;
    };
}

void main() {
    IO.println(label(new Approved(250)));
    IO.println(label(new Declined("limit")));
}
```

## Pratique

- Pontos como records
- Pontos iguais (equals e hashCode)
