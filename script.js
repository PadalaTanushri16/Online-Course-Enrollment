
// Array of Objects

const enrollments = [
    { studentName: "Arun", rollNumber: "101", courseName: "JavaScript", department: "CSE", status: "Enrolled" },

    { studentName: "Priya", rollNumber: "102", courseName: "React JS", department: "CSE", status: "Enrolled" },

    { studentName: "Kumar", rollNumber: "103", courseName: "JavaScript", department: "CSE", status: "Pending" },

    { studentName: "Divya", rollNumber: "104", courseName: "Python", department: "IT", status: "Enrolled" },

    { studentName: "Ravi", rollNumber: "105", courseName: "Python", department: "IT", status: "Enrolled" }
];

// Display Students

function displayStudents() {

    const selectedDepartment =
        document.getElementById("department").value;

    // filter() method

    const filteredStudents = selectedDepartment === "All"
        ? enrollments
        : enrollments.filter(student =>
            student.department === selectedDepartment
        );

    // Display records in table

    let tableContent = "";

    filteredStudents.forEach(student => {
        tableContent += `
            <tr>
                <td>${student.studentName}</td>
                <td>${student.rollNumber}</td>
                <td>${student.courseName}</td>
                <td>${student.department}</td>
                <td>${student.status}</td>
            </tr>
        `;
    });

    document.getElementById("studentTable").innerHTML =
        tableContent;

    // map() method

    const jsStudents = enrollments
        .filter(student =>
            student.courseName === "JavaScript"
        )
        .map(student => student.studentName);

    // reduce() method

    const totalEnrolled = enrollments
        .filter(student =>
            student.courseName === "JavaScript"
        )
        .reduce((count, student) => {
            return student.status === "Enrolled"
                ? count + 1
                : count;
        }, 0);

    // Display Output

    document.getElementById("students").innerText =
        filteredStudents.map(student =>
            student.studentName
        ).join(", ");

    document.getElementById("javascriptStudents").innerText =
        jsStudents.join(", ");

    document.getElementById("total").innerText =
        totalEnrolled;
}

// Initial Display

displayStudents();
