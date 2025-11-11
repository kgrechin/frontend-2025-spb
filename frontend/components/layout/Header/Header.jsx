import styles from './Header.module.css'

export default function Header({
  children,
}) {
  return (
    <header className={styles.Header}>
      {children}
    </header>
  )
}
