import ItemsAccordion from '../components/Accordion'
import styles from './bestPractices.module.css'

const items = [
    {
      summary: 'Dobra praktyka 1) Testuj również niepomyślne scenariusze',
      details: `Nie testuj wyłącznie scenariusza, w którym wszystko przebiega pomyślnie.
      Sprawdzaj także nietypowe działania oraz przypadki, w których użytkownik
      może próbować wykorzystać aplikację w niezamierzony sposób`,
      id: '1',
    },
    {
        summary: 'Dobra praktyka 2) Używaj stabilnych selektorów',
        details: `Używaj atrybutów data-*, aby odseparować selektory od zmian w CSS
        i JavaScript. Unikaj wybierania elementów na podstawie atrybutów lub nazw
        takich jak id, class czy tag oraz tekstu, który może się zmienić.
        Nie używaj zbyt ogólnych selektorów, np. cy.get(button), i nie uzależniaj
        selektorów od stylów`,
        id: '2',
    },
    {
        summary: 'Dobra praktyka 3) Nie przypisuj wartości zwracanych przez polecenia',
        details: `Cypress NIE działa synchronicznie.`,
        id: '3',
    },
    {
        summary: 'Dobra praktyka 5) Dbaj o niezależność testów',
        details: `Nie uzależniaj jednego testu od drugiego. Zarządzanie takimi testami
        szybko staje się trudne`,
        id: '4',
    },
    {
        summary: 'Dobra praktyka 6) Nie przejmuj się pisaniem bardzo małych testów',
        details: `Pisanie bardzo małych testów, podobnych do testów jednostkowych,
        może być nadmierne i nieefektywne. Cypress resetuje różne elementy stanu
        między testami, co zajmuje czas. W dłuższym teście E2E nadal zobaczysz,
        która asercja zakończyła się niepowodzeniem`,
        id: '5',
    },
    {
        summary: 'Dobra praktyka 7) Przygotuj stan przed uruchomieniem testów',
        details: `Nie czyść stanu za pomocą after ani afterEach. Jedną z zalet Cypress
        jest możliwość stopniowego pisania testów i kodu aplikacji. Jeśli stan nie zostanie
        zachowany po teście, trudniej będzie ustalić, co przetestować dalej.
        Jeśli coś zakończy się niepowodzeniem w trakcie testu, funkcje sprzątające after
        mogą nie zostać uruchomione. Cypress czyści już część stanu między testami,
        więc nie zawsze trzeba robić to samodzielnie`,
        id: '6',
    },
]

export default function BestPracticesPage(){
    return (
        <main className={styles.main}>
            <h1 className={styles.header}>
                Dobre praktyki (zalecane przez Cypress)
            </h1>
            <ItemsAccordion items={items} />
        </main>
    )
}