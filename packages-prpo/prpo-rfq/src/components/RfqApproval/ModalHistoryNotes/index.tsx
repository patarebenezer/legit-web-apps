import { useMemo } from 'react'
import { Dialog, DialogContent, DialogContentText, DialogTitle } from '@mui/material'

interface IProps {
  openModal: boolean
  toggle?: (row: any) => void
  row?: any
}

export function ModalNotesHistory(props: IProps) {
  const { openModal, toggle, row } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle id='scroll-dialog-title'>NOTES</DialogTitle>
          <DialogContent dividers>
            <DialogContentText id='scroll-dialog-description'>{row?.notes}</DialogContentText>
          </DialogContent>
        </Dialog>
      </>
    )
  }, [openModal, toggle, row])

  return renderMain
}

export default ModalNotesHistory
