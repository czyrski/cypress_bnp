'use client'

import { useEffect, useRef, useState } from 'react'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded'
import HourglassEmptyRoundedIcon from '@mui/icons-material/HourglassEmptyRounded'
import ExerciseHeader from '../components/ExerciseHeader'

export default function WaitingPage() {
  const [status, setStatus] = useState('idle')
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  function start() {
    setStatus('loading')
    timer.current = setTimeout(() => {
      setStatus('ready')
      timer.current = null
    }, 2000)
  }

  function reset() {
    clearTimeout(timer.current)
    timer.current = null
    setStatus('idle')
  }

  return (
    <main className="page inner-page" data-cy="waiting-page">
      <ExerciseHeader number="05" tag="OCZEKIWANIE" title="Element z opóźnieniem"
        description="Nie wszystko pojawia się od razu. Sprawdź, jak przetestować element, na który trzeba chwilę poczekać." />
      <div className="workspace-grid">
        <section className="workspace-card">
          <div className="workspace-heading"><div><span className="card-overline">CHWILA CIERPLIWOŚCI</span><h2>Gotowi, do startu...</h2><p>Kliknij przycisk, a po 2 sekundach pojawi się komunikat.</p></div><span className="workspace-number">05</span></div>
          <div className="waiting-stage">
            <div className="waiting-icon"><HourglassEmptyRoundedIcon /></div>
            <strong>Mała przerwa, duża nauka</strong>
            <p>Uruchom ćwiczenie i zaobserwuj, jak zmienia się zawartość strony.</p>
            <div className="waiting-actions">
              <button type="button" className="button button-dark" onClick={start} disabled={status === 'loading'} data-cy="waiting-start">
                {status === 'ready' ? 'Uruchom ponownie' : 'Pokaż komunikat'} <ArrowForwardRoundedIcon /></button>
              {status !== 'idle' && <button type="button" className="button button-text" onClick={reset} data-cy="waiting-reset">Zacznij od nowa</button>}
            </div>
          </div>
          <div aria-live="polite">
            {status === 'loading' && <div className="notice loading-notice" role="status" data-cy="waiting-loading"><span className="spinner" />
              <div><strong>Chwileczkę...</strong><p>Przygotowujemy komunikat.</p></div></div>}
            {status === 'ready' && <div className="notice success-notice" role="status" data-cy="waiting-result"><CheckCircleOutlineRoundedIcon />
              <div><strong>Udało się!</strong><p>Ten komunikat pojawił się po krótkim oczekiwaniu.</p></div></div>}
          </div>
        </section>
        <aside className="tip-card"><div className="tip-icon">✳</div><span>NA CO ZWRÓCIĆ UWAGĘ?</span><h3>Daj elementom chwilę.</h3>
          <p>Sprawdź, czego na początku nie ma na stronie, co widać podczas oczekiwania i co pojawia się na końcu.</p>
          <div className="tip-divider" /><small>MOŻESZ ĆWICZYĆ</small><div className="tip-tags"><span>Widoczność</span><span>Oczekiwanie</span><span>Asercje</span></div></aside>
      </div>
    </main>
  )
}
