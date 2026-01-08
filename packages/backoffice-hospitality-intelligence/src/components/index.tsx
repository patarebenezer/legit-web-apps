import { styled } from '@mui/material/styles'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}))

interface DiscardPopUpProps {
  onCancel: () => void
  isOpen: boolean
  children: React.ReactNode
}

function DiscardPopUp(props: DiscardPopUpProps) {
  return (
    <BootstrapDialog onClose={props.onCancel} aria-labelledby='customized-dialog-title' open={props.isOpen}>
      <DialogContent>{props.children}</DialogContent>
    </BootstrapDialog>
  )
}

export { DiscardPopUp }
