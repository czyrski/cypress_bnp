import Accordion from './components/Accordion'
import styles from './page.module.css'

const reasonsCypressIsGreat = [
  {
    summary: 'Powód 1',
    details: 'Narzędzie do testowania, biblioteka asercji oraz możliwość tworzenia atrap i stubów w jednym',
    id: '1'
  },
  {
    summary: 'Powód 2',
    details: 'Testy E2E i komponentowe pozwalające sprawdzać rzeczywiste zachowanie aplikacji',
    id: '2'
  },
  {
    summary: 'Powód 3',
    details: 'Testy są pisane w JavaScript i uruchamiane w przeglądarce',
    id: '3'
  },
  {
    summary: 'Powód 4',
    details: 'Dobra wydajność i możliwość stosunkowo łatwej integracji z CI/CD',
    id: '4'
  },
  {
    summary: 'Powód 5',
    details: 'Bezpośredni dostęp do DOM i testowanej aplikacji',
    id: '5'
  },
  {
    summary: 'Powód 6',
    details: 'Wygodne narzędzia dla osób piszących testy',
    id: '6'
  },
  {
    summary: 'Powód 7',
    details: 'Stosowanie dobrych praktyk pomaga ograniczyć niestabilność testów',
    id: '7'
  },
]

export default function Home() {
  return (
    <main className={styles.main}>
        <h1 className={styles.header}>Dlaczego Cypress?</h1>
        <ul>
          <Accordion items={reasonsCypressIsGreat} />
        </ul>
    </main>
  )
}
