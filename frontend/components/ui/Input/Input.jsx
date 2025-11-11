import styles from './Input.module.css'
import cn from 'classnames'

export default function Input({
  value = '',
  onChange,
  className,
  placeholder,
  variant = 'secondary',
}) {
  return (
    <input
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      className={
        cn(
          styles.Input, {
            [styles[`Input_${variant}`]]: !!variant,
          },
          className,
        )
      }
    />
  )
}
