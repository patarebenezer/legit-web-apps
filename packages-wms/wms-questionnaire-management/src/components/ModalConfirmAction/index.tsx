import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material'
import { useMemo } from 'react'

export type ModalCustomProps = {
  title: string
  textInfo: string
  negativeText?: string
  negativeColor?: 'primary' | 'secondary' | 'error' | 'warning' | 'success' | 'info'
  negativeVariant?: 'text' | 'outlined' | 'contained'
  negativeAction?: () => void
  positiveText?: string
  positiveColor?: 'primary' | 'secondary' | 'error' | 'warning' | 'success' | 'info'
  positiveVariant?: 'text' | 'outlined' | 'contained'
  positiveAction?: () => void
}

type ModalConfirmActionProps = {
  isOpen: boolean
  onClose: () => void
} & ModalCustomProps

const ModalConfirmAction = (props: ModalConfirmActionProps) => {
  const {
    isOpen,
    onClose,
    title,
    textInfo,
    negativeText = 'cancel',
    negativeColor = 'primary',
    negativeVariant = 'outlined',
    negativeAction,
    positiveText = 'confirm',
    positiveColor = 'primary',
    positiveVariant = 'contained',
    positiveAction
  } = props

  const renderMain = useMemo(
    () => (
      <Dialog open={isOpen} onClose={onClose} maxWidth='sm'>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          <Typography>{textInfo}</Typography>
        </DialogContent>
        <DialogActions sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
          <Button color={negativeColor} variant={negativeVariant} onClick={negativeAction}>
            {negativeText}
          </Button>
          <Button color={positiveColor} variant={positiveVariant} onClick={positiveAction}>
            {positiveText}
          </Button>
        </DialogActions>
      </Dialog>
    ),
    [
      isOpen,
      negativeAction,
      negativeColor,
      negativeText,
      negativeVariant,
      onClose,
      positiveAction,
      positiveColor,
      positiveText,
      positiveVariant,
      textInfo,
      title
    ]
  )

  return renderMain
}

export default ModalConfirmAction
