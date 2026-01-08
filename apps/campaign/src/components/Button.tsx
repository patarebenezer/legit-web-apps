import { ButtonHTMLAttributes, FC, ReactNode } from 'react'
import cx from 'classnames'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  loading?: boolean
  className?: string
  buttonType?: 'primary' | 'secondary'
  fullwidth?: boolean
}

const Button: FC<ButtonProps> = ({
  children,
  disabled,
  loading = false,
  className = '',
  fullwidth = false,
  buttonType = 'primary',
  ...rest
}) => {
  const type = {
    primary: 'bg-dandelion-300 text-black',
    secondary: 'bg-radical-red-600 text-white'
  }

  const full = fullwidth ? 'w-full' : ''

  return (
    <button
      className={cx('text-center py-3 px-6 rounded', type[buttonType], full, className)}
      {...rest}
      disabled={disabled || loading}
    >
      {children}
    </button>
  )
}

export default Button
