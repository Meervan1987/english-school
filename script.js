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