alert("Добро пожаловать в нашу English School!");
function registerStudent() {
    alert("Спасибо! Скоро мы свяжемся с вами.");
}
function showForm() {
    document.getElementById("registration")
        .style.display = "block";
}

function sendApplication() {
    let name = document.getElementById("studentName").value;
    let phone = document.getElementById("studentPhone").value;
    let course = document.getElementById("course").value;

    if (name === "" || phone === "" || course === "") {
        alert("Заполните все поля!");
        return;
    }

    alert("Спасибо, " + name + "! Ваша заявка принята.");
}
function chooseCourse(courseName) {
    alert("Вы выбрали курс: " + courseName);
}

const form = document.getElementById("studentForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("studentName").value;
    const phone = document.getElementById("studentPhone").value;
    const course = document.getElementById("studentCourse").value;

    const student = {
        name: name,
        phone: phone,
        course: course
    };

    let students = JSON.parse(
        localStorage.getItem("students") || "[]"
    );

    students.push(student);

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    document.getElementById("result").textContent =
        "Спасибо, " + name + "! Вы успешно записаны.";

    form.reset();

});
