/* React Imports */
import React, { useCallback } from 'react'

/* Third Party Imports */
import startCase from 'lodash/startCase'
import { Chip, type SxProps, type Theme } from '@mui/material'

/* Type Imports */
import type { IProps } from './types'

const CustomChip: React.FC<IProps> = props => {
  const { label, sx } = props

  /* Functions */
  const getChipColor = useCallback((status?: string): SxProps<Theme> | undefined => {
    if (status?.toLowerCase().startsWith('week')) {
      return {
        backgroundColor: '#DCFCE7',
        color: '#166534',
        border: '1px solid #4ADE80'
      }
    }
    switch (status) {
      case 'NEW':
        return {
          backgroundColor: '#DCFCE7',
          color: '#166534'
        }
      case 'ANALYZED':
        return {
          backgroundColor: '#DCFCE7',
          color: '#166534'
        }
      case 'AUTHORIZED':
        return {
          backgroundColor: '#F3E8FF',
          color: '#6B21A8'
        }
      case 'READY_TO_ANALYZED':
        return {
          backgroundColor: '#DBEAFE',
          color: '#1E40AF'
        }
      case 'WAITING_TO_AUTHORIZATION':
        return {
          backgroundColor: '#FEF9C3',
          color: '#92400E'
        }
      case 'WAITING_AUTHORIZATION':
        return {
          backgroundColor: '#FEF9C3',
          color: '#92400E'
        }
      case 'DRAFT':
        return {
          backgroundColor: '#FFEDD5',
          color: '#9A3412'
        }
      case 'WITHDRAW':
        return {
          backgroundColor: '#FEE2E2',
          color: '#991B1B'
        }
      default:
        return {
          backgroundColor: '#F5F5F7',
          border: '1px solid #4C4E648A'
        }
    }
  }, [])

  return (
    <Chip
      {...props}
      label={label ? startCase(label.toLowerCase().replace(/_/gi, ' ')) : undefined}
      sx={sx || getChipColor(label)}
    />
  )
}

export default CustomChip
