import { ButtonHTMLAttributes, FC, ReactNode } from 'react'
import cx from 'classnames'

export interface TagProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  className?: string
}

export const Tag: FC<TagProps> = ({ children, className = '', ...rest }) => {
  return (
    <button
      className={cx('text-scaffold-80 rounded-lg bg-[#FFDD62] p-1 flex items-center justify-center text-sm', className)}
      {...rest}
    >
      {children}
    </button>
  )
}
