## In short

A **tree** is a hierarchy: one **root**, and every other node has exactly one **parent**. Org charts, folders, web pages and the expressions a compiler reads are trees. A node's **depth** is its distance from the root, and a node with no children is a **leaf**. A **parent array** stores a whole tree in one array: `parent[i]` is node i's parent, −1 for the root.

A **binary search tree** (BST) keeps smaller keys on the left of every node and bigger keys on the right, so a search walks down a single path: O(height). Random insertions give a height of about 2 log₂ n; sorted insertions build a chain of height n, a slow linked list. That's why Java's `TreeMap` rebalances itself. The slides insert keys one by one.

<!-- readings -->

![Inserting 8, 3, 10 and 6 into a binary search tree, then searching 6 along the path 8, 3, 6](bst-steps.svg)

## 1. Roots, parents and depth

```java
int[] parent = {-1, 0, 0, 1, 1, 2, 4, 4}; // node 0 is the root
int[] depth = new int[parent.length];
int[] children = new int[parent.length];
for (int i = 1; i < parent.length; i++) {
    depth[i] = depth[parent[i]] + 1;
    children[parent[i]]++;
}
for (int i = 0; i < parent.length; i++) {
    IO.println("node " + i + ": depth " + depth[i] + ", children " + children[i] + (children[i] == 0 ? " (a leaf)" : ""));
}
```

🧪 **Try it:** add node 8 with parent 6: what is its depth? Why can this loop fill `depth` in one pass? (Each parent comes before its children here.)

## Practice

- Org Chart
- BST Builder
