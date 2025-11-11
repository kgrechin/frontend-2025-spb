import styles from './Textarea.module.css'

import { useRef, useLayoutEffect } from 'react'
import cn from 'classnames'

export default function Textarea({
  value = '',
  onChange,
  rows = 1,
  maxRows = 10,
  style,
  className,
  placeholder,
}) {
  const textareaRef = useRef(null)

  const adjustHeight = () => {
    const textarea = textareaRef.current
    if (!textarea) {
      return
    }

    textarea.style.height = 'auto'

    const scrollHeight = textarea.scrollHeight
    const lineHeight = parseInt(getComputedStyle(textarea).lineHeight)
    const currentRows = Math.floor(scrollHeight / lineHeight)

    const newHeight = currentRows > maxRows
      ? lineHeight * maxRows
      : lineHeight * currentRows

    textarea.style.height = newHeight + 'px'
  }

  useLayoutEffect(() => {
    adjustHeight()
  }, [value])

  const handleChange = (e) => {
    onChange?.(e)
    requestAnimationFrame(adjustHeight)
  }

  return (
    <textarea
      ref={textareaRef}
      className={
        cn(
          styles.Textarea,
          className,
        )
      }
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      rows={rows}
      style={{
        resize: 'none',
        overflow: 'auto',
        minHeight: '1.5em',
        lineHeight: '1.5em',
        fontWeight: 400,
        fontSize: 14,
        ...style
      }}
    />
  )
}
