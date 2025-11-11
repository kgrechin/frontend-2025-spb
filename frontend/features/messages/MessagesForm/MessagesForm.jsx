import styles from './MessagesForm.module.css'

import { useState } from 'react'
import { useAsyncData } from '../../../hooks'
import { messagesBus } from '../messages.bus'
import { useMessagesStore } from '../../../store/messages'

import Form from '../../../components/ui/Form'
import Button from '../../../components/ui/Button'
import Textarea from '../../../components/ui/Textarea'
import SendOutline from '../../../assets/send_outline.svg?react'

export default function MessagesForm({ chatID }) {
  const [message, setMessage] = useState('')
  const createMessage = useMessagesStore((state) => state.createMessage)
  const { execute: executeCreateMessage } = useAsyncData(createMessage)

  const onSubmit = async (event) => {
    event.preventDefault()

    if (message) {
      const { error } = await executeCreateMessage({
        message,
        chat: chatID
      })
      if (!error) {
        setMessage('')
        messagesBus.emit('message:create', {
          chatID,
        })
      }
    }
  }

  return (
    <Form
      row={true}
      submitOnEnter={true}
      onSubmit={onSubmit}
      className={styles.MessagesForm}
    >
      <div className={styles.MessagesForm_textarea}>
        <Textarea
          value={message}
          placeholder={'Сообщение...'}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <Button
        rounded={true}
        variant={'violet'}
        width={45}
        height={45}
      >
        <SendOutline />
      </Button>
    </Form>
  )
}
