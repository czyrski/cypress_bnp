'use client'

import { useState } from 'react'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import RemoveRoundedIcon from '@mui/icons-material/RemoveRounded'
import ExerciseHeader from '../components/ExerciseHeader'

export default function ControlsPage() {
  const [level, setLevel] = useState('')
  const [topics, setTopics] = useState([])
  const [notifications, setNotifications] = useState(false)
  const [count, setCount] = useState(0)

  function toggleTopic(topic) {
    setTopics(current => current.includes(topic) ? current.filter(item => item !== topic) : [...current, topic])
  }

  function reset() {
    setLevel('')
    setTopics([])
    setNotifications(false)
    setCount(0)
  }

  return (
    <main className="page inner-page" data-cy="controls-page">
      <ExerciseHeader number="04" tag="INTERAKCJE" title="Elementy wyboru"
        description="Klikaj, wybieraj i zmieniaj ustawienia. Każda interakcja daje coś do sprawdzenia." />
      <div className="workspace-grid">
        <section className="workspace-card">
          <div className="workspace-heading"><div><span className="card-overline">TWOJE USTAWIENIA</span><h2>Wybierz po swojemu</h2><p>Sprawdź, jak działają różne elementy formularza.</p></div><span className="workspace-number">04</span></div>
          <div className="control-section field">
            <label htmlFor="experience">Poziom doświadczenia</label>
            <p className="field-hint">Wybierz jedną opcję z listy.</p>
            <select id="experience" data-cy="experience-select" value={level} onChange={event => setLevel(event.target.value)}>
              <option value="">Wybierz poziom</option><option value="beginner">Dopiero zaczynam</option>
              <option value="intermediate">Mam już podstawy</option><option value="advanced">Mam doświadczenie</option>
            </select>
          </div>
          <fieldset className="control-section option-fieldset">
            <legend>Co Cię interesuje?</legend><p className="field-hint">Możesz zaznaczyć więcej niż jedną opcję.</p>
            <div className="option-list">
              <label className="check-label"><input type="checkbox" data-cy="topic-ui" checked={topics.includes('Interfejs')}
                onChange={() => toggleTopic('Interfejs')} /><span>Testowanie interfejsu</span></label>
              <label className="check-label"><input type="checkbox" data-cy="topic-automation" checked={topics.includes('Automatyzacja')}
                onChange={() => toggleTopic('Automatyzacja')} /><span>Automatyzacja</span></label>
            </div>
          </fieldset>
          <div className="control-section switch-row">
            <div><strong>Powiadomienia</strong><p className="field-hint">Włącz lub wyłącz przełącznik.</p></div>
            <button type="button" className={`switch ${notifications ? 'on' : ''}`} role="switch" aria-label="Powiadomienia"
              aria-checked={notifications} data-cy="notifications-switch" onClick={() => setNotifications(current => !current)}><span /></button>
          </div>
          <div className="control-section counter-row">
            <div><strong>Licznik</strong><p className="field-hint">Zmień wartość przyciskami.</p></div>
            <div className="counter"><button type="button" aria-label="Zmniejsz licznik" data-cy="counter-decrease" onClick={() => setCount(current => current - 1)}><RemoveRoundedIcon /></button>
              <output data-cy="counter-value" aria-label="Wartość licznika">{count}</output>
              <button type="button" aria-label="Zwiększ licznik" data-cy="counter-increase" onClick={() => setCount(current => current + 1)}><AddRoundedIcon /></button></div>
          </div>
          <div className="selection-summary" data-cy="controls-summary">
            <span>PODSUMOWANIE WYBORU</span>
            <p>Poziom: <strong data-cy="selected-level">{level === 'beginner' ? 'Dopiero zaczynam' : level === 'intermediate' ? 'Mam już podstawy' : level === 'advanced' ? 'Mam doświadczenie' : 'Nie wybrano'}</strong></p>
            <p>Tematy: <strong data-cy="selected-topics">{topics.length ? topics.join(', ') : 'Nie wybrano'}</strong></p>
            <p>Powiadomienia: <strong data-cy="notifications-status">{notifications ? 'Włączone' : 'Wyłączone'}</strong></p>
          </div>
          <button type="button" className="button button-text controls-reset" onClick={reset} data-cy="controls-reset">Przywróć ustawienia</button>
        </section>
        <aside className="tip-card"><div className="tip-icon">✳</div><span>NA CO ZWRÓCIĆ UWAGĘ?</span><h3>Jedno kliknięcie, różne stany.</h3>
          <p>Sprawdź, czy zaznaczenie opcji zmienia podsumowanie i czy przywrócenie ustawień cofa wybór.</p>
          <div className="tip-divider" /><small>MOŻESZ ĆWICZYĆ</small><div className="tip-tags"><span>Wybór</span><span>Klikanie</span><span>Stan elementu</span></div></aside>
      </div>
    </main>
  )
}
