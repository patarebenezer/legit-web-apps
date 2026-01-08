import { ButtonHTMLAttributes } from 'react'

export interface IProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  //   children: React.ReactNode
  //   childrenType?: 'light' | 'medium' | 'bold'
  className?: string
  lefticon?: React.ReactNode
  righticon?: React.ReactNode
  iscentered?: boolean | string
  //   onClick: () => void
  disabled?: boolean
  label: string
  variant: 'primary' | 'outline' | 'ghost' | 'sp-purple' | 'sp-green' | 'cancel' | 'sp-orange' | 'sp-orange-bg'
  size: 'base' | 'sm' | 's' | 'xs' | 'download' | 'order' // change prop to size, conflict with html button type
  loading?: boolean
}
