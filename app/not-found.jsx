import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="page">
      <div className="empty-page">
        <span className="section-kicker">BŁĄD 404</span>
        <h1>Tej strony tu nie ma<span>.</span></h1>
        <p>Wróć na stronę główną i wybierz ćwiczenie.</p>
        <Link className="button button-dark" href="/">Wróć do ćwiczeń</Link>
      </div>
    </main>
  )
}
