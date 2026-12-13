import ItemsAccordion from '../components/Accordion'
import styles from './overview.module.css'

const items = [
    {
      summary: 'Krok 1) Sklonuj repozytorium',
      details: 'git clone https://github.com/czyrski/cypress_bnp.git',
      id: '1',
    },
    {
      summary: 'Krok 2) Zainstaluj zależności',
      details: 'npm ci',
      id: '2',
    },
    {
      summary: 'Krok 3) Uruchom aplikację',
      details: 'npm run dev',
      id: '3',
    },
    {
      summary: 'Krok 4) Zainstaluj Cypress',
      details: 'npm install --save-dev --save-exact cypress@16.5.1',
      id: '4',
    },
    {
      summary: 'Krok 5) Otwórz i skonfiguruj Cypress',
      details: 'npx cypress open',
      id: '5',
    },
  ]

export default function Overview(){
    return (
        <main className={styles.main}>
            <h1 className={styles.header}>
                Wprowadzenie i instalacja
            </h1>
            <ItemsAccordion items={items} />
        </main>
    )
}
