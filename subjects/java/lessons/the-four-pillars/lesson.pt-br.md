## Em resumo

A programação orientada a objetos se apoia em quatro ideias. Você já usou as duas primeiras um pouco; esta lição passa por cada uma.

Se qualquer código pode mudar um campo, nada impede um valor inválido, como um termostato a 500 graus. Marque os campos como `private`: só os métodos da própria classe podem mexer neles. O resto do código passa por métodos que conferem cada mudança. Um método que só lê um campo costuma se chamar **getter**.

<!-- readings -->

## 1. Os quatro pilares

```java
class Thermostat {
    private int target = 20;

    void setTarget(int degrees) {
        if (degrees < 10 || degrees > 30) {
            IO.println("Ignorado: " + degrees + " está fora da faixa");
            return;
        }
        target = degrees;
    }

    int getTarget() {
        return target;
    }
}

void main() {
    Thermostat t = new Thermostat();
    t.setTarget(23);
    t.setTarget(500);
    IO.println("Alvo: " + t.getTarget());
}
```

🧪 **Experimente:** no `main`, escreva `t.target = 500;`: aqui compila, porque um arquivo de código compacto põe tudo, o `main` incluído, dentro de uma classe só, e o `private` só barra código de fora dessa classe. Num arquivo separado, a mesma linha dá erro, então passe sempre pelo `setTarget`. Depois acrescente `void warmer()`, que sobe o alvo em 1, mas nunca acima de 30.

### Experimente outro caso

Uma reserva deve manter o número de lugares disponíveis quando o pedido excede a capacidade. Preveja as duas saídas. Acrescente uma verificação que também recuse pedidos negativos.

```java
class Seats {
    private int available = 3;
    void reserve(int n) {
        if (n <= available) available -= n;
    }
    int remaining() { return available; }
}
void main() {
    Seats seats = new Seats();
    seats.reserve(4);
    IO.println(seats.remaining());
    seats.reserve(-1);
    IO.println(seats.remaining());
}
```

## Pratique

- Conta bancária (encapsulamento)
