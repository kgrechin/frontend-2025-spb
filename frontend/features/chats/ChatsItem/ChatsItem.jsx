import styles from './ChatsItem.module.css'

import { Link } from 'react-router-dom'
import { formatTimestamp } from '../../../utils'

import AvatarCard from '../../../components/ui/AvatarCard'
import Typography from '../../../components/ui/Typography'
import CheckDoubleOutline from '../../../assets/check_double_outline.svg?react'

export default function ChatsItem({ chat }) {
  return (
    <Link
      to={`/chat/${chat.id}`}
      className={styles.ChatsItem}
    >
      <AvatarCard
        avatar={chat.avatar}
        title={chat.title}
        subtitle={chat.lastMessage.text}
      />
      <div className={styles.ChatsItem_time}>
        <CheckDoubleOutline />
        <Typography
          fontSize={13}
          fontWeight={300}
          color={'secondary'}
        >
          {formatTimestamp(chat.updatedAt)}
        </Typography>
      </div>
    </Link>
  )
}
