
function displayStudents() {

    const students = JSON.parse(
        localStorage.getItem("students") || "[]"
    );

    const studentList =
        document.getElementById("studentList");

    const totalStudents =
        document.getElementById("totalStudents");

    totalStudents.textContent = students.length;

    studentList.replaceChildren();

    if (students.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "Пока нет зарегистрированных учеников.";

        studentList.appendChild(message);
        return;
    }

    students.forEach(function(student, index) {

        const card = document.createElement("div");
        card.className = "student-item";

        const name = document.createElement("h3");
        name.textContent = "Имя: " + student.name;

        const phone = document.createElement("p");
        phone.textContent = "Телефон: " + student.phone;

        const course = document.createElement("p");
        course.textContent = "Курс: " + student.course;

        const button = document.createElement("button");
        button.className = "delete-btn";
        button.textContent = "Удалить";

        button.addEventListener("click", function() {

            const updatedStudents = JSON.parse(
                localStorage.getItem("students") || "[]"
            );

            updatedStudents.splice(index, 1);

            localStorage.setItem(
                "students",
                JSON.stringify(updatedStudents)
            );

            displayStudents();
        });

        card.append(name, phone, course, button);
        studentList.appendChild(card);
    });
}

displayStudents();
