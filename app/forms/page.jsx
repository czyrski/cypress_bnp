'use client'

import { useState } from 'react'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded'
import ExerciseHeader from '../components/ExerciseHeader'

const initialValues = { name: '', email: '', subject: '', message: '', consent: false }

export default function FormsPage() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [sentName, setSentName] = useState('')

  function update(field, value) {
    setValues(current => ({ ...current, [field]: value }))
    setErrors(current => ({ ...current, [field]: '' }))
    setSentName('')
  }

  function submit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!values.name.trim()) nextErrors.name = 'Podaj swoje imię.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) nextErrors.email = 'Podaj poprawny adres e-mail.'
    if (!values.subject) nextErrors.subject = 'Wybierz temat wiadomości.'
    if (!values.message.trim()) nextErrors.message = 'Wpisz treść wiadomości.'
    if (!values.consent) nextErrors.consent = 'Zaznacz zgodę, aby wysłać formularz.'
    setErrors(nextErrors)
    setSentName(Object.keys(nextErrors).length === 0 ? values.name.trim() : '')
  }

  function reset() {
    setValues(initialValues)
    setErrors({})
    setSentName('')
  }

  return (
    <main className="page inner-page" data-cy="forms-page">
      <ExerciseHeader number="02" tag="POLA I WALIDACJA" title="Formularz kontaktowy"
        description="Wypełnij formularz i sprawdź, co się stanie. Pamiętaj, że żadna wiadomość nie zostanie wysłana." />
      <div className="workspace-grid">
        <section className="workspace-card">
          <div className="workspace-heading"><div><span className="card-overline">TWÓJ FORMULARZ</span><h2>Napisz do nas</h2><p>Wszystkie pola są wymagane.</p></div><span className="workspace-number">02</span></div>
          <form onSubmit={submit} noValidate data-cy="contact-form">
            <div className="form-grid">
              <div className="field">
                <label htmlFor="contact-name">Imię <span>*</span></label>
                <input id="contact-name" data-cy="contact-name" value={values.name} onChange={event => update('name', event.target.value)}
                  placeholder="np. Ania" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
                {errors.name && <span className="field-error" id="name-error" data-cy="name-error">{errors.name}</span>}
              </div>
              <div className="field">
                <label htmlFor="contact-email">Adres e-mail <span>*</span></label>
                <input id="contact-email" data-cy="contact-email" type="email" value={values.email} onChange={event => update('email', event.target.value)}
                  placeholder="np. ania@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />
                {errors.email && <span className="field-error" id="email-error" data-cy="email-error">{errors.email}</span>}
              </div>
              <div className="field full-width">
                <label htmlFor="contact-subject">Temat <span>*</span></label>
                <select id="contact-subject" data-cy="contact-subject" value={values.subject} onChange={event => update('subject', event.target.value)}
                  aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? 'subject-error' : undefined}>
                  <option value="">Wybierz temat</option>
                  <option value="question">Mam pytanie</option>
                  <option value="feedback">Chcę zostawić opinię</option>
                  <option value="other">Inny temat</option>
                </select>
                {errors.subject && <span className="field-error" id="subject-error" data-cy="subject-error">{errors.subject}</span>}
              </div>
              <div className="field full-width">
                <label htmlFor="contact-message">Wiadomość <span>*</span></label>
                <textarea id="contact-message" data-cy="contact-message" value={values.message} onChange={event => update('message', event.target.value)}
                  placeholder="Napisz kilka słów..." rows={5} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />
                {errors.message && <span className="field-error" id="message-error" data-cy="message-error">{errors.message}</span>}
              </div>
            </div>
            <div className="consent-block">
              <label className="check-label"><input type="checkbox" data-cy="contact-consent" checked={values.consent}
                onChange={event => update('consent', event.target.checked)} aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? 'consent-error' : undefined} /> <span>Potwierdzam, że to formularz ćwiczeniowy.</span></label>
              {errors.consent && <span className="field-error" id="consent-error" data-cy="consent-error">{errors.consent}</span>}
            </div>
            <div className="form-actions"><button className="button button-dark" type="submit" data-cy="contact-submit">Wyślij wiadomość <ArrowForwardRoundedIcon /></button>
              <button className="button button-text" type="button" onClick={reset} data-cy="contact-reset">Wyczyść formularz</button></div>
            {sentName && <div className="notice success-notice" role="status" data-cy="contact-success"><CheckCircleOutlineRoundedIcon />
              <div><strong>Gotowe, {sentName}!</strong><p>Formularz został poprawnie wypełniony. To tylko ćwiczenie — nic nie wysłaliśmy.</p></div></div>}
          </form>
        </section>
        <aside className="tip-card"><div className="tip-icon">✳</div><span>NA CO ZWRÓCIĆ UWAGĘ?</span><h3>Nie tylko poprawne dane.</h3>
          <p>Sprawdź, co pojawia się po wysłaniu pustego formularza i jak zmieniają się komunikaty po uzupełnieniu pól.</p>
          <div className="tip-divider" /><small>MOŻESZ ĆWICZYĆ</small><div className="tip-tags"><span>Wpisywanie</span><span>Walidacja</span><span>Asercje</span></div></aside>
      </div>
    </main>
  )
}
