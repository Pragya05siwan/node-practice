// # **JavaScript Day 10 – Homework 📝**


// **Question 1: Print Array Elements**

// Create an array containing 5 student names.

// ```
// let students = ["Amit", "Priya", "Rahul", "Sneha", "Raj"];
// ```

// Perform the following tasks:

// 1. Print all student names using a traditional `for` loop.
// 2. Print all student names using a `for...of` loop.
// 3. Print each student's name on a separate line.
let students = ["Amit", "Priya", "Rahul", "Sneha", "Raj"];

// 1. Traditional for loop
for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}

// 2. for...of loop
for (let name of students) {
    console.log(name);
}

// **Question 2: Array Numbers Challenge**

// Create an array:

// ```
// let numbers = [12, 45, 23, 67, 89, 10];
// ```

// Using a `for...of` loop:

// 1. Print all array elements.
// 2. Calculate the sum of all numbers.
// 3. Find the largest number in the array.
// 4. Find the smallest number in the array.

// **Condition:** Don't use built-in methods to find the largest or smallest number.
let numbers = [12, 45, 23, 67, 89, 10];

let sum = 0;
let largest = numbers[0];
let smallest = numbers[0];

for (let num of numbers) {
    console.log(num);
    sum = sum + num;
    if (num > largest) {
        largest = num;
    }
    if (num < smallest) {
        smallest = num;
    }
}

console.log("Sum:", sum);
console.log("Largest:", largest);
console.log("Smallest:", smallest);

// **Question 3: Student Object**

// Create an object containing the following student details:

// ```
// let student = {
//   name: "Amit",
//   age: 22,
//   course: "JavaScript",
//   marks: 85,
//   city: "Pune"
// };
// ```

// Perform these tasks:

// 1. Print the student's name using dot notation.
// 2. Print the student's age using bracket notation.
// 3. Use a `for...in` loop to print all keys and their values.
// 4. Print only the values of the object using a `for...in` loop.
let student = {
    name: "Pragya",
    age: 22,
    course: "JavaScript",
    marks: 85,
    city: "Pune"
};
console.log(student.name);
console.log(student["age"]);
for (let key in student) {
    console.log(key + " : " + student[key]);
}
for (let key in student) {
    console.log(student[key]);
}
// **Question 4: Product Details Using Object**

// Create an object representing an online shopping product.

// Include these properties:

// - `productName`
// - `price`
// - `category`
// - `brand`
// - `stock`

// Using a `for...in` loop, print all properties and their values in this format:

// ```
// productName : Mobile
// price : 15000
// category : Electronics
// brand : Samsung
// stock : 10
// ```
let product = {
    productName: "Mobile",
    price: 15000,
    category: "Electronics",
    brand: "Samsung",
    stock: 10
};

for (let key in product) {
    console.log(key + " : " + product[key]);
}
// **Question 5: Array and Object Challenge**

// Create an array containing three student objects.

// ```
// let students = [
//   { name: "Amit", age: 21, marks: 85 },
//   { name: "Tejas", age: 22, marks: 92 },
//   { name: "Raj", age: 20, marks: 75 }
// ];
// ```

// Perform these tasks:

// 1. Use a `for...of` loop to access each student object.
// 2. Print each student's name, age, and marks.
// 3. Print only the names of all students.
// 4. Calculate the total marks of all three students.

// */
let students = [
    { name: "Amit", age: 21, marks: 85 },
    { name: "Tejas", age: 22, marks: 92 },
    { name: "Raj", age: 20, marks: 75 }
];
let totalMarks = 0;
for (let student of students) {
    console.log("Name:", student.name);
    console.log("Age:", student.age);
    console.log("Marks:", student.marks);
    totalMarks = totalMarks + student.marks;
}
for (let student of students) {
    console.log(student.name);
}
console.log("Total Marks:", totalMarks);