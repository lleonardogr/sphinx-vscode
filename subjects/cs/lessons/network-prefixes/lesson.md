## In short

A **prefix** such as `/26` says how many of the 32 bits name the **network**; the rest number the **hosts** in it. All host bits 0 is the **network address**, all 1 is the **broadcast address**, and the addresses in between are for devices, so a `/26` has 2⁶ − 2 = 62. The slides split one address.

A router chooses where to send a packet by the **longest prefix** in its table that matches the destination: a more specific network wins over a general one, and `0.0.0.0/0`, the **default route**, matches everything.

On top of IP, **TCP** numbers the data, confirms what arrived and resends what was lost, so pages and files arrive complete and in order. **UDP** skips all that, which suits video calls and games, where a late packet is useless anyway. Below, packets arrive shuffled, and TCP's sequence numbers put them back in order. TCP numbers **bytes**, not packets: each packet's number is the position of its first byte, so `"He"` takes bytes 1 and 2 and the next packet starts at byte 3:

<!-- readings -->

![For 192.168.1.130/26 the first two bits of the last byte name the network: network .128, broadcast .191, devices .129 to .190](subnet-steps.svg)

## 1. Networks and prefixes

```java
for (int prefix = 22; prefix <= 30; prefix++) {
    long addresses = 1L << (32 - prefix);
    IO.println(String.format("/%d: %,5d addresses, %,5d for devices", prefix, addresses, addresses - 2));
}
```

🧪 **Try it:** which prefix fits an office of 100 devices with the least waste? What is special about `/31` and `/32`?

## Practice

- Read an HTTP Request
- Subnet Calculator
- Routing Table
