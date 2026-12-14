
// Приветствие
alert("Добро пожаловать в нашу English School!");

// Выбор курса
function chooseCourse(courseName) {
    const courseSelect = document.getElementById("studentCourse");

    courseSelect.value = courseName;

    document.getElementById("registration").scrollIntoView({
        behavior: "smooth"
    });
}

// Регистрация ученика
const form = document.getElementById("studentForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    // Получаем данные из формы
    const name = document.getElementById("studentName").value.trim();
    const phone = document.getElementById("studentPhone").value.trim();
    const course = document.getElementById("studentCourse").value;

    // Проверяем данные
    if (!name || !phone || !course) {
        alert("Пожалуйста, заполните все поля!");
        return;
    }

    // Создаём запись ученика
    const student = {
        name: name,
        phone: phone,
        course: course,
        date: new Date().toLocaleDateString("ru-RU")
    };

    // Получаем сохранённые заявки
    let students = [];

    try {
        students = JSON.parse(localStorage.getItem("students") || "[]");

        if (!Array.isArray(students)) {
            students = [];
        }
    } catch (error) {
        students = [];
    }

    // Сохраняем новую заявку
    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    // Показываем результат
    document.getElementById("result").textContent =
        "Спасибо, " + name + "! Ваша заявка принята.";

    // Очищаем форму
    form.reset();
});
