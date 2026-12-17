
import { useState } from 'react'

function Admin({ onBack }) {
  const [applications, setApplications] = useState(() => {
    return JSON.parse(
      localStorage.getItem('applications') || '[]'
    )
  })
  const [search, setSearch] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('Все курсы')
  const [sortOrder, setSortOrder] = useState('newest')

  const totalApplications = applications.length

const beginnerCount = applications.filter(
  (application) => application.course === 'Английский для начинающих'
).length

const schoolCount = applications.filter(
  (application) => application.course === 'Английский для школьников'
).length

const ieltsCount = applications.filter(
  (application) => application.course === 'Подготовка к IELTS'
).length

  const deleteApplication = (id) => {
    const updatedApplications = applications.filter(
      (application) => application.id !== id
    )

    setApplications(updatedApplications)

    localStorage.setItem(
      'applications',
      JSON.stringify(updatedApplications)
    )
  }

 const filteredApplications = applications.filter((application) => {
  const searchText = search.trim().toLowerCase()

  const name = application.name.toLowerCase()
  const phone = String(application.phone).replace(/\D/g, '')
  const searchPhone = searchText.replace(/\D/g, '')

  const matchesSearch =
    name.includes(searchText) ||
    phone.includes(searchPhone)

  const matchesCourse =
    selectedCourse === 'Все курсы' ||
    application.course === selectedCourse

  return matchesSearch && matchesCourse

  
})
const sortedApplications = [...filteredApplications].sort((a, b) => {
  if (sortOrder === 'newest') {
    return b.id - a.id
  }

  return a.id - b.id
})


  

  return (
    <div className="admin">
      <h1>Панель администратора</h1>
      <button onClick={onBack}>
  Вернуться на главную
</button>
<h2>Список учеников: {applications.length}</h2>


<div className="admin-stats">
  <p>Всего заявок: {totalApplications}</p>
  <p>Английский для начинающих: {beginnerCount}</p>
  <p>Английский для школьников: {schoolCount}</p>
  <p>Подготовка к IELTS: {ieltsCount}</p>
</div>

<input
  className="admin-search"
  type="text"
  placeholder="Поиск по имени или телефону..."
  value={search}
  onChange={(event) => setSearch(event.target.value)}
/>

<select
  className="admin-search"
  value={selectedCourse}
  onChange={(event) => setSelectedCourse(event.target.value)}
>
  <option value="Все курсы">Все курсы</option>
  <option value="Английский для начинающих">Английский для начинающих</option>
  <option value="Английский для школьников">Английский для школьников</option>
  <option value="Подготовка к IELTS">Подготовка к IELTS</option>
</select>
<select
  className="admin-search"
  value={sortOrder}
  onChange={(event) => setSortOrder(event.target.value)}
>
  <option value="newest">Сначала новые</option>
  <option value="oldest">Сначала старые</option>
</select>





      {applications.length === 0 ? (
  <p>Заявок пока нет.</p>
) : filteredApplications.length === 0 ? (
  <p>По вашему запросу ничего не найдено.</p>
) : (
  sortedApplications.map((application) => (


          <div className="application-card" key={application.id}>
            <h3>{application.name}</h3>
            <p>Телефон: {application.phone}</p>
            <p>Курс: {application.course}</p>
            <p>Дата: {application.date}</p>

            <button
              onClick={() => deleteApplication(application.id)}
            >
              Удалить заявку
            </button>
          </div>
        ))
      )}
    </div>
  )
}

export default Admin
