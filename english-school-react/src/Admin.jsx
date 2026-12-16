
import { useState } from 'react'

function Admin({ onBack }) {
  const [applications, setApplications] = useState(() => {
    return JSON.parse(
      localStorage.getItem('applications') || '[]'
    )
  })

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

  return (
    <div className="admin">
      <h1>Панель администратора</h1>
      <button onClick={onBack}>
  Вернуться на главную
</button>

      <h2>Заявки учеников: {applications.length}</h2>

      {applications.length === 0 ? (
        <p>Заявок пока нет.</p>
      ) : (
        applications.map((application) => (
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
