# `@lucid-softworks/number-round-to`

Round numbers to decimal places without the common `1.005` scaling error.
Negative digits round to tens, hundreds, and beyond.

```ts
import { roundTo } from "@lucid-softworks/number-round-to";

roundTo(1.005, 2); // 1.01
roundTo(1234.5, -2); // 1200
```
