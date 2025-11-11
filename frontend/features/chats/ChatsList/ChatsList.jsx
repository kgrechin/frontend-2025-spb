import styles from './ChatsList.module.css'

import { useChatsStore } from '../../../store/chats'

import ChatsItem from '../ChatsItem'

export default function ChatsList() {
  const chats = useChatsStore((state) => state.chats)

  return (
    <div className={styles.ChatsList}>
      {chats.map((chat) => (
        <ChatsItem
          key={chat.id}
          chat={chat}
        />
      ))}
    </div>
  )
}
