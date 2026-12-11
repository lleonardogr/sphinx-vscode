## In short

Three **traversals** visit every node. **Pre-order** (node, left, right) copies a tree; **in-order** (left, node, right) gives a BST's keys sorted; **post-order** (left, right, node) finishes the children first, which is how a folder adds up the sizes of its contents.

A **trie** is a tree of letters: each path from the root spells a prefix, so counting the words that start with "car" takes three steps down. A sorted set gives the same answer with a range: the words from "car" up to "car{" (`{` comes right after `z`).

- **Recursion on a deep, chain-shaped tree** can overflow the call stack: walk it with a loop.
- **Sorted insertions into a plain BST** make it a list; use `TreeMap` or shuffle first.
- **Forgetting the null child:** every recursive method needs its `if (n == null)` base case.
- **Assuming parents come before children** in a parent array: fill depths with a loop up the parents if not.

<!-- readings -->

## 1. Traversals

```java
record Node(int key, Node left, Node right) {}

void main() {
    Node tree = new Node(5, new Node(3, new Node(1, null, null), new Node(4, null, null)), new Node(8, null, new Node(9, null, null)));
    StringBuilder pre = new StringBuilder(), in = new StringBuilder(), post = new StringBuilder();
    walk(tree, pre, in, post);
    IO.println("pre-order:  " + pre);
    IO.println("in-order:   " + in);
    IO.println("post-order: " + post);
}

void walk(Node n, StringBuilder pre, StringBuilder in, StringBuilder post) {
    if (n == null) return;
    pre.append(n.key()).append(' ');
    walk(n.left(), pre, in, post);
    in.append(n.key()).append(' ');
    walk(n.right(), pre, in, post);
    post.append(n.key()).append(' ');
}
```

🧪 **Try it:** which traversal printed the keys sorted, and why? Where is the root in each of the three lines?

## Practice

- Autocomplete
- Folder Sizes
