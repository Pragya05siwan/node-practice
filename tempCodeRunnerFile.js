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