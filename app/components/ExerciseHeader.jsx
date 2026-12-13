import Link from 'next/link'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'

export default function ExerciseHeader({ number, tag, title, description }) {
  return (
    <>
      <div className="page-topline"><span>PRACOWNIA TESTOWANIA</span><span className="topline-status"><span /> GOTOWE DO ĆWICZEŃ</span></div>
      <Link href="/" className="back-link"><ArrowBackRoundedIcon /> Wszystkie ćwiczenia</Link>
      <header className="exercise-header">
        <div className="section-kicker">ĆWICZENIE {number} / 05 <span>·</span> {tag}</div>
        <h1>{title}<span>.</span></h1>
        <p>{description}</p>
      </header>
    </>
  )
}
