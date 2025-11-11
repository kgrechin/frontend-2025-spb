import styles from './Avatar.module.css'
import cn from 'classnames'

export default function Avatar({
  size = 40,
  src,
  style,
  className,
}) {
  return (
    <img
      src={src}
      width={size}
      height={size}
      style={style}
      className={
        cn(
          styles.Avatar,
          className,
        )
      }
    />
  )
}
