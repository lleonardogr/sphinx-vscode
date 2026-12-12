## In short

A **hash table** finds a key in about the same time however many keys it holds. A **hash function** turns the key into a number, its **hash code**, and the table uses it to choose a **bucket**, such as `index = hash % buckets`. Two keys can land in the same bucket, a **collision**: each bucket keeps a short list, and when the table gets too full it doubles its buckets. The slides insert a few keys.

In Java, `HashMap` and `HashSet` call the key's `hashCode()` to find the bucket and `equals()` to compare inside it, so the two must agree: equal keys need equal hash codes. A class that overrides only `equals` breaks the set; a record writes both for you.

<!-- readings -->

![Keys 12, 7, 15 and 9 go to bucket key % 5; 12 and 7 collide in bucket 2, and a lookup only searches that bucket](bucket-steps.svg)

## 1. Hash codes and buckets

```java
IO.println("\"Aa\".hashCode() = " + "Aa".hashCode());
IO.println("\"BB\".hashCode() = " + "BB".hashCode());

int[] buckets = new int[16];
Random random = new Random(4);
for (int i = 0; i < 1000; i++) {
    String word = "word" + random.nextInt(1_000_000);
    buckets[Math.floorMod(word.hashCode(), 16)]++;
}
IO.println("words per bucket: " + Arrays.toString(buckets));
```

🧪 **Try it:** change 16 buckets to 7: are the counts still even? Why do "Aa" and "BB" collide?

## Practice

- Hash Table
