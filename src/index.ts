import {
  Student,
  checkType,
  filterEvenNumbers,
  getIntersection,
  getProperty,
  reverseString,
  toggleReadStatus,
} from "./solutions.js";

console.log("Problem 1:", filterEvenNumbers([1, 2, 3, 4, 5, 6]));
console.log("Problem 2:", reverseString("typescript"));
console.log("Problem 3 (string):", checkType("Hello"));
console.log("Problem 3 (number):", checkType(42));

const user = { id: 1, name: "John Doe", age: 21 };
console.log("Problem 4:", getProperty(user, "name"));

const myBook = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};
console.log("Problem 5:", toggleReadStatus(myBook));

const student = new Student("Alice", 20, "A");
console.log("Problem 6:", student.getDetails());

console.log("Problem 7:", getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));
