'use client'

import { useState } from 'react'
import ExerciseHeader from '../components/ExerciseHeader'

export default function ClickPage() {
  const [clicked, setClicked] = useState(false)

  return (
    <main className="page inner-page" data-cy="click-page">
      <ExerciseHeader number="01" tag="PIERWSZY TEST" title="Pierwsze kliknięcie"
        description="Kliknij przycisk i sprawdź, co pojawi się na stronie." />
      <div className="workspace-grid">
        <section className="workspace-card">
          <div className="workspace-heading"><div><span className="card-overline">TWÓJ PIERWSZY KROK</span><h2>Kliknij przycisk</h2><p>To wszystko, co musisz zrobić.</p></div><span className="workspace-number">01</span></div>
          <button type="button" className="button button-dark" data-cy="click-button" onClick={() => setClicked(true)}>
            Kliknij mnie
          </button>
          {clicked && <p className="notice success-notice" role="status" data-cy="click-result">Brawo! Udało się kliknąć w przycisk!</p>}
        </section>
        <aside className="tip-card"><div className="tip-icon">✳</div><span>NA CO ZWRÓCIĆ UWAGĘ?</span><h3>Jedno kliknięcie.</h3>
          <p>Sprawdź, czy po kliknięciu pojawia się komunikat.</p>
          <div className="tip-divider" /><small>MOŻESZ ĆWICZYĆ</small><div className="tip-tags"><span>Klikanie</span><span>Asercje</span></div></aside>
      </div>
    </main>
  )
}
