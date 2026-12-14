
function displayStudents() {

    // Получаем заявки из браузера
    let students = [];

    try {
        students = JSON.parse(
            localStorage.getItem("students") || "[]"
        );

        if (!Array.isArray(students)) {
            students = [];
        }
    } catch (error) {
        students = [];
    }

    const studentList = document.getElementById("studentList");
    const totalStudents = document.getElementById("totalStudents");

    if (!studentList || !totalStudents) {
        console.error("Не найдены элементы административной панели.");
        return;
    }

    // Показываем количество учеников
    totalStudents.textContent = students.length;

    // Очищаем список
    studentList.replaceChildren();

    // Если заявок нет
    if (students.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "Пока нет зарегистрированных учеников.";

        studentList.appendChild(message);
        return;
    }

    // Создаём карточки учеников
    students.forEach(function(student, index) {

        const card = document.createElement("div");
        card.className = "student-item";

        const name = document.createElement("h3");
        name.textContent = "Имя: " + student.name;

        const phone = document.createElement("p");
        phone.textContent = "Телефон: " + student.phone;

        const course = document.createElement("p");
        course.textContent = "Курс: " + student.course;

        const date = document.createElement("p");
        date.textContent = "Дата регистрации: " + (student.date || "Не указана");

        const button = document.createElement("button");
        button.className = "delete-btn";
        button.textContent = "Удалить";

        button.addEventListener("click", function() {

            const confirmation = confirm(
                "Вы действительно хотите удалить эту заявку?"
            );

            if (!confirmation) {
                return;
            }

            students.splice(index, 1);

            localStorage.setItem(
                "students",
                JSON.stringify(students)
            );

            displayStudents();
        });

        card.append(name, phone, course, date, button);
        studentList.appendChild(card);
    });
}

// Запускаем административную панель
displayStudents();

