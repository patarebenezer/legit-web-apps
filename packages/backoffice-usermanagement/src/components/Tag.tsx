import { capitalize } from 'lodash'
import { Chip, ChipProps } from '@mui/material'

type TagProps = ChipProps & {
  type: 'active' | 'inactive'
  label: string
}

const background = {
  active: 'linear-gradient(0deg, rgba(255, 255, 255, 0.88), rgba(255, 255, 255, 0.88)), #72E128',
  inactive: 'rgba(58, 53, 65, 0.08)',
  default: 'rgba(58, 53, 65, 0.08)'
}

const color = {
  active: '#367909',
  inactive: 'rgba(76, 78, 100, 0.87)',
  default: 'rgba(76, 78, 100, 0.87)'
}

export function Tag({ label, type }: TagProps) {
  return (
    <Chip
      label={capitalize(label)}
      sx={{
        background: background[type],
        borderRadius: '16px',
        border: 'none',
        color: color[type]
      }}
    />
  )
}
