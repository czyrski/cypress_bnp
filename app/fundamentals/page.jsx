import ItemsAccordion from '../components/Accordion'
import styles from './fundamentals.module.css'

const items = [
    {
      summary: 'Podstawa 1) Bloki describe',
      details: `Testy umieszczamy w bloku describe. Przyjmuje on dwa argumenty.
      Pierwszy to opis tego, co testujemy. Drugi to funkcja zawierająca testy w tym bloku`,
      id: '1',
    },
    {
        summary: 'Podstawa 2) Bloki it',
        details: `W bloku describe znajdują się bloki it. Każdy z nich to pojedynczy test.
        Funkcja it() przyjmuje argumenty podobnie jak describe: pierwszy to nazwa testu,
        a drugi to funkcja zawierająca jego kod`,
        id: '2',
      },
    {
        summary: 'Podstawa 3) Polecenia i interakcje z elementami',
        details: `Cypress udostępnia różne polecenia, z których korzystamy za pomocą obiektu cy.
        Na przykład cy.visit('/') otwiera stronę główną aplikacji.
        Dostępne są również polecenia takie jak cy.click(), cy.type() czy cy.check(). *dokumentacja
        UWAGA: Aby testować aplikację lokalnie, uruchom jej serwer deweloperski.
        UWAGA: Cypress działa asynchronicznie. *dokumentacja`,
        id: '3',
      },
      {
        summary: 'Podstawa 4) Pobieranie elementów',
        details: `Często chcemy znaleźć element w DOM i sprawdzić jego właściwości,
        na przykład to, czy nagłówek h1 zawiera określony tekst. W Cypress możemy znaleźć
        element za pomocą funkcji get, przekazując jej selektor CSS`,
        id: '4',
      },
      {
        summary: 'Podstawa 5) Łączenie poleceń i asercje',
        details: `Po znalezieniu elementu możemy wykonać na nim asercję, czyli sprawdzić
        oczekiwany stan. W tym celu łączymy polecenia, na przykład
        get(h1).contains('text'). Cypress udostępnia różne sposoby wykonywania asercji. *dokumentacja`,
        id: '5',
      }
    
  ]

export default function FundamentalsPage(){
    return (
        <main className={styles.main}>
            <h1 data-test="fundamentals-header" className={styles.header}>
                Podstawy testowania
            </h1>
            <ItemsAccordion items={items} />
        </main>
    )
}