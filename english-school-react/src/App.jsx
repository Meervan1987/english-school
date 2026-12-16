import { useState } from 'react'
import './App.css'
import Admin from './Admin'
function App() {
  
  const [studentName, setStudentName] = useState('')
  const [studentPhone, setStudentPhone] = useState('')
  const [studentCourse, setStudentCourse] = useState('')
  const [isAdmin, setIsAdmin] = useState(false)



const handleSubmit = (event) => {
  event.preventDefault()

  if (!studentName.trim() || !studentPhone.trim() || !studentCourse) {
    alert('Пожалуйста, заполните все поля!')
    return
  }

  const newApplication = {
    id: Date.now(),
    name: studentName.trim(),
    phone: studentPhone.trim(),
    course: studentCourse,
    date: new Date().toLocaleString('ru-RU')
  }

  const applications = JSON.parse(
    localStorage.getItem('applications') || '[]'
  )

  applications.push(newApplication)

  localStorage.setItem(
    'applications',
    JSON.stringify(applications)
  )

  alert('Спасибо, ' + studentName + '! Ваша заявка сохранена.')

  setStudentName('')
  setStudentPhone('')
  setStudentCourse('')
}



 return isAdmin ? (
    <Admin onBack={() => setIsAdmin(false)} />
  ) : (
    <div>
      <header>
        <h1>English School</h1>
        <nav>
          <a href="#home">Главная</a>
          <a href="#courses">Курсы</a>
          <a href="#about">О нас</a>
          <a href="#contact">Контакты</a>
        </nav>
        <button onClick={() => setIsAdmin(!isAdmin)}>
  {isAdmin ? 'Закрыть панель' : 'Панель администратора'}
</button>
      </header>

      <main>
        <section id="home">
          <h2>Изучай английский вместе с нами!</h2>
          <p>Открой новые возможности с English School.</p>
          <button>Записаться на курс</button>
        </section>

        
<section id="courses">
  <h2>Наши курсы</h2>

  <div className="course-list">
    <CourseCard
      title="Английский для начинающих"
      description="Изучение английского с нуля. Простая грамматика и разговорная практика."
      price="3 000 сом / месяц"
      details="Изучаем английский с нуля: алфавит, чтение, базовую грамматику, новые слова и разговорную речь."
    />

    <CourseCard
      title="Английский для школьников"
      description="Помощь с школьной программой, грамматикой и разговорной речью."
      price="2 500 сом / месяц"
      details="Улучшаем школьные оценки, изучаем грамматику, расширяем словарный запас и учимся свободно говорить."
    />

    <CourseCard
      title="Подготовка к IELTS"
      description="Развитие Listening, Reading, Writing и Speaking."
      price="5 000 сом / месяц"
      details="Готовимся ко всем четырём частям IELTS: Listening, Reading, Writing и Speaking. Выполняем пробные тесты."
    />
  </div>
</section>


        <section id="about">
          <h2>О нашей школе</h2>
          <p>Мы помогаем ученикам уверенно говорить на английском языке.</p>
        </section>

        
<section id="contact">
  <h2>Запись на обучение</h2>
  <p>Оставьте заявку, и мы свяжемся с вами!</p>

 <form onSubmit={handleSubmit}>
    <input
      type="text"
      placeholder="Ваше имя"
      value={studentName}
      onChange={(event) => setStudentName(event.target.value)}
    />

    <input
      type="tel"
      placeholder="Ваш номер телефона"
      value={studentPhone}
      onChange={(event) => setStudentPhone(event.target.value)}
    />

    <select
      value={studentCourse}
      onChange={(event) => setStudentCourse(event.target.value)}
    >
      <option value="">Выберите курс</option>
      <option value="Английский для начинающих">Английский для начинающих</option>
      <option value="Английский для школьников">Английский для школьников</option>
      <option value="Подготовка к IELTS">Подготовка к IELTS</option>
    </select>

    <button type="submit">Отправить заявку</button>
  </form>
</section>

      </main>

      

    </div>
  )
  
}



function CourseCard({ title, description, price, details }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="course-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <h4>{price}</h4>

      <button onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'Закрыть' : 'Подробнее'}
      </button>

      {isOpen && (
  <div className="course-details">
    <p>{details}</p>
  </div>
)}
    </div>
  )
}


export default App
