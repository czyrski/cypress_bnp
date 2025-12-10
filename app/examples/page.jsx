import ItemsAccordion from '../components/Accordion'
import PostButton from '../components/PostButton'
import styles from './examples.module.css'
import GrudgeList from '../components/GrudgeList'

const items = [
  {
    summary: 'Example 1) Multi-page testing',
    details: `You can quite easily write tests across pages to better test
    entire user workflows. You can click on navigation buttons or use cy.visit().
    You can also use cy.location("pathname").should("equal", "/some-path") to assert 
    you're in the correct location`,
    id: '1',
  },
  {
    summary: 'Example 2) Intercepts',
    details: `Cypress provides different ways of working with
    network requests. One way is by using intercepts`,
    id: '2',
  },
  {
    summary: 'Example 4) To do list',
    details: `Let's test some actual state changes`,
    id: '3',
  },
]

export default function ExamplesPage(){ 
    return (
        <main className={styles.main}>
            <h1 className={styles.header}>
                Examples
            </h1>
            <ItemsAccordion items={items} />
            <div className={styles.postButton}>
            <PostButton className={styles.postButton} />
            </div>
            <GrudgeList />
        </main>
    )
}