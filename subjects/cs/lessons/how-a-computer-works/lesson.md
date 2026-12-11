## In short

The CPU repeats one cycle, billions of times per second. It **fetches** the instruction at the address in the **program counter** (PC), **decodes** what it asks for, **executes** it, and moves the PC to the next one. A **jump** instruction changes the PC instead: that's how `if` and loops work down there. The slides run a tiny program, step by step.

A CPU is, at heart, a loop around a `switch`: read the instruction at the PC, do what it says, move on. This toy machine has one register, the **accumulator**, and three instructions. Real processors have hundreds of instructions and dozens of registers, but the loop is the same.

<!-- readings -->

![A three-instruction program run step by step: the program counter moves on and the accumulator goes from 0 to 5 to 8](cpu-cycle-steps.svg)

## 1. The four parts

```java
Runtime runtime = Runtime.getRuntime();
IO.println("Java version:     " + System.getProperty("java.version"));
IO.println("Operating system: " + System.getProperty("os.name") + " (" + System.getProperty("os.arch") + ")");
IO.println("Processor cores:  " + runtime.availableProcessors());
IO.println("Memory the JVM may use: " + runtime.maxMemory() / (1024 * 1024) + " MiB");
IO.println("Storage (first disk):   " + java.io.File.listRoots()[0].getTotalSpace() / (1024L * 1024 * 1024) + " GiB");
```

🧪 **Try it:** compare the memory line with your computer's total RAM (in its settings): the JVM gets only part of it. Which line is the CPU, which is RAM, and which is storage? Input and output don't appear: which device shows you these lines?

## Practice

- Instruction Decoder
- Stack Machine
