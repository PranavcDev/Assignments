const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true,
    },
];

// Display all student records.
console.log("1. All student records.")
console.log(students)

// Display only the name, email and course of each student using the map() method.
console.log("2. Name, Email & Course:")
const basicDetails = students.map((student) => ({
  name: student.name,
  email: student.email,
  course: student.course,
}));
console.log(basicDetails)

// Display all students enrolled in the MERN Stack course using the filter() method.

console.log("3. All students enrolled in the MERN Stack course")
const MERN = students.filter(e => e.course == "MERN Stack")
console.log(MERN)

// Display all students who have scored more than 75 marks using the filter() method.
console.log("4. Students scored more than 75 marks")
const moreThan75 = students.filter(student => student.marks > 75)
console.log(moreThan75)

// Find the student whose ID is 3 using the find() method.
console.log("5. Student with id 3")
const student = students.find(student => student.id == 3)
console.log(student)

// Sort students by their marks in descending order using the sort() method.
console.log("6. Students with their marks in descending order")
const marksDesc = students.sort((student1, student2) => student2.marks - student1.marks)
console.log(marksDesc)

// Display the names of all students in uppercase using the map() method.
console.log("7. All names in uppercase")
const upName = students.map(student => student.name.toUpperCase())
console.log(upName)