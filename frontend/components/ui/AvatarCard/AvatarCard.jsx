import styles from './AvatarCard.module.css'

import Avatar from '../Avatar'
import Typography from '../Typography'

export default function AvatarCard({
  avatar,
  title,
  subtitle,
}) {
  return (
    <div className={styles.AvatarCard_wrapper}>
      <Avatar
        src={avatar}
      />
      <div className={styles.AvatarCard_meta}>
        <Typography
          fontSize={15}
          fontWeight={400}
          className={styles.AvatarCard_title}
        >
          {title}
        </Typography>
        <Typography
          fontSize={14}
          fontWeight={300}
          color={'secondary'}
          className={styles.AvatarCard_subtitle}
        >
          {subtitle}
        </Typography>
      </div>
    </div>
  )
}
