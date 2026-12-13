import Link from 'next/link'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import CheckRoundedIcon from '@mui/icons-material/CheckRounded'
import { exercises } from './components/exercises'

export default function Home() {
  return (
    <main className="page home-page" data-cy="home-page">
      <div className="page-topline"><span>PRACOWNIA TESTOWANIA</span><span className="topline-status"><span /> GOTOWE DO ĆWICZEŃ</span></div>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><AutoAwesomeRoundedIcon /> MIEJSCE DO NAUKI PRZEZ PRAKTYKĘ</div>
          <h1>Testowanie zaczyna się <em>od ciekawości.</em></h1>
          <p>Witaj w swojej pracowni. Wybierz ćwiczenie, poznaj interakcje i sprawdź, jak przetestować je z Cypress.</p>
          <a className="button button-dark hero-button" href="#exercises">Odkryj ćwiczenia <ArrowForwardRoundedIcon /></a>
          <div className="hero-caption"><span className="caption-line" /> UCZ SIĘ WE WŁASNYM TEMPIE</div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-window">
            <div className="art-window-bar"><span /><span /><span /><div>twoja przestrzeń do ćwiczeń</div></div>
            <div className="art-window-body">
              <div className="art-heading"><span className="art-symbol">✳</span><div><strong>Wszystko gotowe!</strong><small>Możesz zaczynać</small></div></div>
              <div className="art-check"><span><CheckRoundedIcon /></span> Wybierz ćwiczenie</div>
              <div className="art-check"><span><CheckRoundedIcon /></span> Poznaj działanie strony</div>
              <div className="art-check art-check-last"><span>3</span> Napisz swój test</div>
            </div>
          </div>
          <div className="art-float"><span>✳</span><div><strong>Praktyka czyni</strong><small>coraz lepsze testy</small></div></div>
          <span className="art-star">✳</span>
        </div>
      </section>

      <section id="exercises" className="exercise-section">
        <div className="section-heading">
          <div><div className="section-kicker">WYBIERZ SWÓJ NASTĘPNY KROK</div><h2>Przestrzeń do ćwiczeń<span>.</span></h2></div>
          <p>Pięć małych światów, mnóstwo możliwości.<br />Od czego zaczniesz?</p>
        </div>
        <div className="exercise-grid">
          {exercises.map(({ key, href, title, description, tag, number, Icon, color }) => (
            <Link href={href} className="exercise-card" key={key} data-cy={`exercise-${key}`}>
              <div className="card-top"><span className={`icon-tile ${color}`}><Icon /></span><span className="card-number">{number} / 05</span></div>
              <div className="card-tag">{tag}</div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="card-action"><span>Przejdź do ćwiczenia</span><ArrowForwardRoundedIcon /></div>
            </Link>
          ))}
        </div>
      </section>
      <div className="page-footer"><span>MAŁE KROKI. DUŻE MOŻLIWOŚCI.</span><span>IGORLAB © PRACOWNIA TESTOWANIA</span></div>
    </main>
  )
}
