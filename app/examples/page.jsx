import ItemsAccordion from '../components/Accordion'
import PostButton from '../components/PostButton'
import styles from './examples.module.css'
import GrudgeList from '../components/GrudgeList'

const items = [
  {
    summary: 'Przykład 1) Testowanie wielu stron',
    details: `Możesz pisać testy obejmujące wiele stron, aby sprawdzić cały scenariusz
    użytkownika. Korzystaj z przycisków nawigacyjnych lub polecenia cy.visit().
    Możesz też użyć cy.location("pathname").should("equal", "/some-path"),
    aby sprawdzić, czy znajdujesz się pod właściwym adresem`,
    id: '1',
  },
  {
    summary: 'Przykład 2) Przechwytywanie żądań',
    details: `Cypress udostępnia różne sposoby pracy z żądaniami sieciowymi.
    Jednym z nich jest przechwytywanie żądań`,
    id: '2',
  },
  {
    summary: 'Przykład 4) Lista zadań',
    details: `Przetestujmy zmiany stanu aplikacji`,
    id: '3',
  },
]

export default function ExamplesPage(){ 
    return (
        <main className={styles.main}>
            <h1 className={styles.header}>
                Przykłady
            </h1>
            <ItemsAccordion items={items} />
            <div className={styles.postButton}>
            <PostButton className={styles.postButton} />
            </div>
            <GrudgeList />
        </main>
    )
}