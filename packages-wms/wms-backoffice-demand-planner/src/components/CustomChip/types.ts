import type { ChipProps } from '@mui/material'

export interface IProps extends Omit<ChipProps, 'label'> {
  label?: string
}
