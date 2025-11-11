import styles from './MessagesItem.module.css'
import cn from 'classnames'

import { useUsersStore } from '../../../store/users'
import { formatTimestamp } from '../../../utils'

import Typography from '../../../components/ui/Typography'
import CheckDoubleOutline from '../../../assets/check_double_outline.svg?react'

export default function MessagesItem({ message }) {
  const currentUser = useUsersStore((state) => state.currentUser)

  return (
    <div
      className={cn(
        styles.MessagesItem, {
          [styles.MessagesItem_my]: message.creator.username === currentUser.username,
        }
      )}
    >
      <Typography
        fontSize={14}
        fontWeight={400}
      >
        {message.text}
      </Typography>
      <div className={styles.MessagesItem_time}>
        <Typography
          fontSize={13}
          fontWeight={300}
          color={'secondary'}
        >
          {formatTimestamp(message.updatedAt, true)}
        </Typography>
        <CheckDoubleOutline />
      </div>
    </div>
  )
}
