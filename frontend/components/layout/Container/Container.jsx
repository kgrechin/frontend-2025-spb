import styles from './Container.module.css'
import cn from 'classnames'

export default function Container({
  ref,
  children,
  transparent,
  className,
}) {
  return (
    <div
      ref={ref}
      className={
        cn(
          styles.Container, {
            [styles.Container_transparent]: transparent,
          },
          className,
        )
      }
    >
      {children}
    </div>
  )
}
