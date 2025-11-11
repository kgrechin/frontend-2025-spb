import styles from './MessagesList.module.css'

import { useMessagesStore } from '../../../store/messages'

import MessagesItem from '../MessagesItem'

export default function MessagesList({ chatID }) {
  const messagesState = useMessagesStore((state) => state.messages)
  const messagesList = messagesState[chatID] ?? []

  return (
    <div className={styles.MessagesList}>
      {messagesList.map((message) => (
        <MessagesItem
          key={message.id}
          message={message}
        />
      ))}
    </div>
  )
}
