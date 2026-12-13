import ItemsAccordion from '../components/Accordion'
import styles from './component.module.css'

const items = [
    {
      summary: 'Wprowadzenie',
      details: `Cypress pozwala również testować pojedyncze komponenty aplikacji
      za pomocą testów komponentowych`,
      id: '1',
    },
    {
        summary: 'Testy komponentowe a E2E',
        details: `Testy komponentowe w Cypress korzystają z tego samego narzędzia
        do uruchamiania testów, poleceń i API, ale testują komponenty zamiast stron.
        Główna różnica polega na tym, że komponenty są budowane za pomocą serwera
        deweloperskiego zamiast wyświetlania ich w całej aplikacji. Dzięki temu testy
        mogą być szybsze i mniej zależne od infrastruktury niż testy E2E
        obejmujące te same fragmenty kodu`,
        id: '2',
      },
      {
        summary: 'Dodatkowa konfiguracja',
        details: `Testy komponentowe mogą wymagać dodatkowej konfiguracji projektu.
        Na przykład w Next.js może ona wyglądać tak:
        
        const { defineConfig } = require('cypress')

        module.exports = defineConfig({
          component: {
            devServer: {
              framework: 'next',
              bundler: 'webpack',
            },
          },
        })`,
        id: '3'
      },
      {
        summary: 'Przykład',
        details: `Możesz zamontować komponent za pomocą cy.mount(). Następnie możesz
        wchodzić z nim w interakcje i wykonywać asercje, tak jak w teście E2E.
        Przetestujmy komponent Accordion`,
        id: '4'
      }
]

export default function ComponentPage(){
    return (
        <main className={styles.main}>
            <h1 className={styles.header}>Testowanie komponentów</h1>
            <ItemsAccordion items={items} />
        </main>
    )
}