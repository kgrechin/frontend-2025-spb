import styles from './PageAuth.module.css'

import Container from '../../components/layout/Container'
import UsersAuthForm from '../../features/users/UsersAuthForm'

export default function PageAuth() {
  return (
    <Container className={styles.PageAuth_container}>
      <UsersAuthForm />
    </Container>
  )
}
