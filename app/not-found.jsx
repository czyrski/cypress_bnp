import styles from './page.module.css'

export default function NotFound() {
  return (
    <main className={styles.main}>
      <h1 className={styles.header}>404</h1>
      <p>Nie znaleziono strony.</p>
    </main>
  )
}
