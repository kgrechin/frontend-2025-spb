import styles from './Form.module.css'
import cn from 'classnames'

export default function Form({
  row,
  children,
  onSubmit,
  className,
  submitOnEnter,
}) {
  return (
    <form
      onSubmit={onSubmit}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && submitOnEnter) {
          onSubmit(e)
        }
      }}
      className={
        cn(
          styles.Form, {
            [styles.Form_row]: !!row,
          },
          className,
        )
      }
    >
      {children}
    </form>
  )
}
