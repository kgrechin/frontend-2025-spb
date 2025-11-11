import styles from './Typography.module.css'
import cn from 'classnames'

export default function Typography({
  tag,
  children,
  fontSize,
  fontWeight,
  className,
  color,
}) {
  const Component = tag ?? 'span'

  return (
    <Component
      className={cn(
        styles.Typography, {
          [styles[`Typography_${color}`]]: !!color,
        },
        className,
      )}
      style={{
        fontWeight: fontWeight ?? 400,
        fontSize: `${fontSize ?? 14}px`,
      }}
    >
      {children}
    </Component>
  )
}
