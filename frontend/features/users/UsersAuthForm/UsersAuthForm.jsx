import styles from './UsersAuthForm.module.css'

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUsersStore } from '../../../store/users'
import { useUsersAuthFormValidation } from './UsersAuthForm.validation'
import { authList, registerList, initialState } from './UsersAuthForm.constants'

import Form from '../../../components/ui/Form'
import Input from '../../../components/ui/Input'
import Button from '../../../components/ui/Button'

export default function UsersAuthForm() {
  const [isRegister, setIsRegister] = useState(false)
  const [credentials, setCredentials] = useState(() => ({ ...initialState }))

  const authUser = useUsersStore((state) => state.authUser)
  const createUser = useUsersStore((state) => state.createUser)

  const navigate = useNavigate()
  const { isValid } = useUsersAuthFormValidation(credentials, isRegister)

  const onSubmit = async (e) => {
    e.preventDefault()

    const body = isRegister
      ? credentials
      : {
        username: credentials.username,
        password: credentials.password,
      }

    const method = isRegister
      ? createUser
      : authUser

    try {
      await method(body)
      await navigate('/chats')
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Form
      onSubmit={onSubmit}
      className={styles.UsersAuthForm}
    >
      {(isRegister ? registerList : authList).map(({ credential, placeholder }) => {
        return (
          <label
            key={credential}
            htmlFor={credential}
          >
            <Input
              placeholder={placeholder}
              value={credentials[credential]}
              className={styles.UsersAuthForm_input}
              onChange={(event) => {
                setCredentials((value) => ({
                  ...value,
                  [credential]: event.target.value,
                }))
              }}
            />
          </label>
        )
      })}
      <Button
        disabled={!isValid}
        variant={'primary'}
        className={styles.UsersAuthForm_button}
      >
        {isRegister ? 'Регистрация' : 'Войти'}
      </Button>
      <Button
        variant={'link'}
        onClick={(e) => {
          e.preventDefault()
          setIsRegister((value) => !value)
          setCredentials({ ...initialState })
        }}
      >
        {isRegister ? 'Уже зарегестрированы?' : 'Еще не зарегистрированы?'}
      </Button>
    </Form>
  )
}
