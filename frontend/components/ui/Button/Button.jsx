import styles from './Button.module.css'
import cn from 'classnames'

export default function Button({
  to,
  tag,
  children,
  width,
  height,
  rounded,
  disabled,
  variant = 'default',
  className,
  style,
  onClick,
}) {
  const Component = tag ?? 'button'

  return (
    <Component
      to={to}
      onClick={onClick}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        ...style,
      }}
      className={
        cn(
          styles.Button, {
            [styles.Button_rounded]: !!rounded,
            [styles.Button_disabled]: !!disabled,
            [styles[`Button_${variant}`]]: !!variant,
          },
          className,
        )
      }
    >
      {children}
    </Component>
  )
}
