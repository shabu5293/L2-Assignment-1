# How Generics build reusable and type-safe code

## Introduction

Generics let us write one function, class, or interface that works with many data types while still preserving strict type checking.

## The problem without generics

Without generics, we often duplicate logic for each type:

```ts
function firstNumber(items: number[]): number {
  return items[0];
}

function firstString(items: string[]): string {
  return items[0];
}
```

The logic is the same, but the code is repeated.

## Generic solution

Generics remove duplication and keep full type accuracy:

```ts
function firstItem<T>(items: T[]): T {
  return items[0];
}

const a = firstItem([1, 2, 3]); // number
const b = firstItem(["a", "b"]); // string
```

TypeScript infers the type from usage and checks everything automatically.

## Real advantage in larger projects

Generics are especially useful for utility helpers, API responses, reusable UI components, and data mappers. They help teams keep one reliable implementation instead of many almost-identical versions.

## Conclusion

Generics combine reuse and safety. You write less code, keep strict typing, and avoid subtle bugs that come from duplicated implementations.
