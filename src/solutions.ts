// Problem 1
export function filterEvenNumbers(numbers: number[]): number[] {
  return numbers.filter((number) => number % 2 === 0);
}

// Problem 2
export function reverseString(input: string): string {
  return input.split("").reverse().join("");
}

// Problem 3
export type StringOrNumber = string | number;

export function checkType(value: StringOrNumber): "String" | "Number" {
  return typeof value === "string" ? "String" : "Number";
}

// Problem 4
export function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// Problem 5
export interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

export function toggleReadStatus(book: Book): Book & { isRead: boolean } {
  return {
    ...book,
    // Keep the original object immutable and attach the default read flag.
    isRead: true,
  };
}

// Problem 6
export class Person {
  public name: string;
  public age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

export class Student extends Person {
  public grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

// Problem 7
export function getIntersection(arr1: number[], arr2: number[]): number[] {
  const arr2Values = new Set(arr2);
  // Set lookup keeps membership checks fast for larger inputs.
  return arr1.filter((value) => arr2Values.has(value));
}
