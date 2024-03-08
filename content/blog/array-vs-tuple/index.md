---
title: "Array vs Tuple in TypeScript"
excerpt: "Array vs Tuple in TypeScript"
published_at: 01/19/2023
emoji: 🫵
tags: ['typescript']
status: published
---


> TLDR: Type of Array's length is `number` wheras tuple is length is a finite static number.
 
So I was solving the typescript challenge [isTuple](https://tsch.js.org/4484/play) and I failed because I didn't know the key distinctions between a tuple and array. So Here I am sharing the learning i had. We will solving the challenge as well once we know the difference

### Arrays
One key distinction of Arrays is that they have variable length. Values can be added/removed to it and typescript won't complain about it. 
```ts
// Array
let array: number[] = [1, 2, 3]

// Typescript won't complain if you update array
array = [1, 2, 3, 4, 5] // Typescript - 👌
array = [1] // // Typescript - 🙂
```
Note: Typescript will complain if you add or remove items from array which is different from the definition.
```ts
array = ['Hi, I am string', 2, 3] 
// Typescript - 😡, 
// Strings can't be a added to the above array as it is only allows numbers
```

### Tuples
Tuples are nothing but arrays with fixed length. 
```ts
// Tuples
let tuple: [number, number] = [1, 2]

// Typescript will complain the 
tuple = [3, 4] // Typescript - 🙂
tuple = [1] // Typescript - 😡, Typescript will throw error
```

### Length
The `length` property of tuple and array will you different results and is the key differentiator  between array and tuple in typescript.

Array's `length` will give you `number` type
```ts
type ArrayOfNumbers = numbers[]

type LengthArray = ArrayOfNumbers['length']
// number
```

where Tuple's length will give you a finite number based on the definition
```ts
type TupleOfTwoNum = [number, number]

type LengthTuple = TupleOfTwoNum['length']
// 2
```

Note: A finite number like `2` is subset of `number` type. But it does work the other way round.
number is not a subset of `2`
```ts
type Example1 = 2 extends number ? true : false // true
type Example2 = number extends 2 ? true : false // false
```

### `IsTuple` Typescript Challenge
The above information on the length is the main thing you will need to solve the `IsTuple` challenge.
Here is the solution:
```ts
type IsTuple<T> =
  [T] extends [never]
    ? false
    : T extends readonly unknown[]
      ? number extends T['length']
        ? false
        : true
      : false
```
#### Explaination:
1. `[T] extends [never]` - checks if T is `never`
2. `T extends readonly unknown[]` - checks if `T` is an array or tuple.
3.  `number extends T['length']` - checks if `T['length']` is `number`, if it s number, it means is an array, otherwise a tuple

### 📚 Resources
- [https://www.youtube.com/watch?v=HXSUJpSic_A](https://www.youtube.com/watch?v=HXSUJpSic_A)
- [https://www.typescriptlang.org/docs/handbook/2/objects.html#tuple-types](https://www.typescriptlang.org/docs/handbook/2/objects.html#tuple-types)