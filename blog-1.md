# Why `unknown` is safer than `any` in TypeScript

## Introduction

When data comes from APIs, forms, or external libraries, its shape is not always guaranteed. TypeScript gives us both `any` and `unknown` for these uncertain cases, but they are not equally safe.

## `any` breaks type safety

The `any` type turns off TypeScript checking for that value. Once a variable is `any`, you can do anything with it, even invalid operations.

```ts
let value: any = "hello";
value.toFixed(2); // Compiles, but crashes at runtime
```

This is why `any` is called a type safety hole.

## `unknown` forces safe checks

`unknown` still allows uncertain data, but it requires narrowing before use. You must prove the type first.

```ts
let value: unknown = "hello";

if (typeof value === "string") {
  console.log(value.toUpperCase()); // Safe
}
```

## Type narrowing in practice

Narrowing means refining a broad type into a specific one using checks like:

- `typeof` for primitives
- `instanceof` for classes
- `"prop" in obj` for object shape checks
- custom type predicates

These checks make runtime behavior and compile-time types align.

## Conclusion

Use `unknown` when data is unpredictable and only use `any` as a last resort. `unknown` keeps your code flexible without giving up safety.
