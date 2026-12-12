## In short

The internet never sends a file in one piece. It cuts data into **packets** of about 1500 bytes, each with a **header** (where it comes from and where it goes) and a piece of the data. **Routers** pass each packet one hop closer to its destination; packets can take different routes and arrive out of order.

Every device has an **IP address**: 4 bytes written like `192.168.1.130`, which to the computer is one 32-bit number. A **prefix** such as `/26` says how many of those bits name the **network**; the rest number the **hosts** in it.

![The address 192.168.1.130/26 split into network and host bits](prefix.svg)

All host bits 0 is the **network address**, all 1 is the **broadcast address**, and the addresses in between are for devices. A router chooses where to send a packet by the **longest prefix** in its table that matches the destination.

On top of IP, **TCP** numbers the data, confirms what arrived and resends what was lost, so pages and files arrive complete and in order. **UDP** skips all that, which suits video calls and games, where a late packet is useless anyway. Before connecting, your computer asks **DNS** for the address of a name like `example.com`. Then the browser opens a TCP connection and sends an **HTTP** request: `GET /index.html HTTP/1.1`.

<!-- readings -->

## 1. Packets

```java
int payload = 1460; // data bytes in a typical 1500-byte packet, after 40 bytes of headers
for (long size : new long[] {1_000, 100_000, 5_000_000}) {
    long packets = (size + payload - 1) / payload; // rounded up
    IO.println(String.format("%,10d bytes: %,6d packets", size, packets));
}
```

🧪 **Try it:** how many packets does a 700 MB video need? What fraction of all the bytes sent is headers?

## Practice

- Valid IPv4 Address
