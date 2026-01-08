import { ButtonHTMLAttributes, FC, ReactNode } from 'react'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  loading?: boolean
  className?: string
}

const Button: FC<ButtonProps> = ({ children, disabled, loading = false, className = '', ...rest }) => {
  return (
    <button className={className} {...rest} disabled={disabled || loading}>
      {children}
    </button>
  )
}

export default Button
