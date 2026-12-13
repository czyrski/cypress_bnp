'use client'

import { useRef, useState } from 'react'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import ChecklistRoundedIcon from '@mui/icons-material/ChecklistRounded'
import ExerciseHeader from '../components/ExerciseHeader'

export default function TasksPage() {
  const [text, setText] = useState('')
  const [tasks, setTasks] = useState([])
  const [error, setError] = useState('')
  const nextId = useRef(0)
  const completed = tasks.filter(task => task.done).length

  function addTask(event) {
    event.preventDefault()
    const title = text.trim()
    if (!title) {
      setError('Wpisz treść zadania.')
      return
    }
    nextId.current += 1
    setTasks(current => [...current, { id: nextId.current, title, done: false }])
    setText('')
    setError('')
  }

  return (
    <main className="page inner-page" data-cy="tasks-page">
      <ExerciseHeader number="03" tag="ZMIANY STANU" title="Lista zadań"
        description="Dodawaj zadania, oznaczaj je jako wykonane i obserwuj, jak zmienia się lista." />
      <div className="workspace-grid">
        <section className="workspace-card">
          <div className="workspace-heading"><div><span className="card-overline">TWOJA LISTA</span><h2>Małe rzeczy do zrobienia</h2><p>Jedno zadanie na raz. Dasz radę!</p></div><span className="workspace-number">03</span></div>
          <form className="task-form" onSubmit={addTask}>
            <div className="field task-field"><label htmlFor="task-input">Nowe zadanie</label><input id="task-input" data-cy="task-input"
              placeholder="Co masz do zrobienia?" maxLength={120} value={text} aria-invalid={Boolean(error)}
              aria-describedby={error ? 'task-error' : undefined} onChange={event => { setText(event.target.value); setError('') }} />
              {error && <span className="field-error" id="task-error" data-cy="task-error">{error}</span>}</div>
            <button type="submit" className="button button-dark" data-cy="task-add"><AddRoundedIcon /> Dodaj</button>
          </form>
          <div className="list-heading"><span>ZADANIA</span><span data-cy="task-count">{completed} z {tasks.length} ukończonych</span></div>
          {tasks.length === 0 ? <div className="empty-state" data-cy="tasks-empty"><div className="empty-icon"><ChecklistRoundedIcon /></div>
            <strong>Tu jest jeszcze pusto</strong><p>Dodaj pierwsze zadanie, żeby zacząć.</p></div> :
            <ul className="task-list" data-cy="task-list">{tasks.map(task => (
              <li className="task-item" key={task.id} data-cy="task-item">
                <label className={`check-label task-label ${task.done ? 'is-done' : ''}`}><input type="checkbox" data-cy="task-complete" checked={task.done}
                  onChange={() => setTasks(current => current.map(item => item.id === task.id ? { ...item, done: !item.done } : item))} /><span>{task.title}</span></label>
                <button className="icon-button" type="button" data-cy="task-delete" aria-label={`Usuń zadanie: ${task.title}`}
                  onClick={() => setTasks(current => current.filter(item => item.id !== task.id))}><DeleteOutlineRoundedIcon /></button>
              </li>
            ))}</ul>}
          {tasks.length > 0 && <div className="list-footer"><button type="button" className="button button-text" data-cy="tasks-clear"
            onClick={() => setTasks([])}>Wyczyść listę</button></div>}
        </section>
        <aside className="tip-card"><div className="tip-icon">✳</div><span>NA CO ZWRÓCIĆ UWAGĘ?</span><h3>Stan ma znaczenie.</h3>
          <p>Sprawdź pustą listę, dodaj kilka zadań, a następnie oznacz i usuń wybrane pozycje.</p>
          <div className="tip-divider" /><small>MOŻESZ ĆWICZYĆ</small><div className="tip-tags"><span>Listy</span><span>Checkboxy</span><span>Usuwanie</span></div></aside>
      </div>
    </main>
  )
}
