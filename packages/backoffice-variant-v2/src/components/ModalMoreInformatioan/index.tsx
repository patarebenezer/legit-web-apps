import { Close } from '@mui/icons-material'
import { Box, Dialog, DialogContent, DialogTitle, IconButton, Typography } from '@mui/material'
import { useMemo } from 'react'
type ModalProps = {
  isOpen: boolean
  onClose: () => void
}
const ModalMoreInformation = (props: ModalProps) => {
  const { isOpen, onClose } = props
  const renderMain = useMemo(
    () => (
      <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth='sm'>
        <DialogTitle display='flex' justifyContent='space-between' alignItems='center'>
          <Box>Inventory Level Type</Box>
          <IconButton onClick={onClose}>
            <Close color='secondary' />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Typography fontWeight='600' mb={2}>
            Automatic Update Menu Status + Alert
          </Typography>
          <Typography color='#4C4E64AD'>
            If the variant <u>is below threshold for alert</u>, then the status of the variant will automatically become
            OOS (out of stock).
          </Typography>
          <Typography mb={4} color='#4C4E64AD'>
            This will also automatically informs to selected WhatsApp Group for OOS information.
          </Typography>
          <Typography fontWeight='600' mb={2}>
            No inventory level
          </Typography>
          <Typography color='#4C4E64AD'>Variant will not have automatic out of stock function</Typography>
        </DialogContent>
      </Dialog>
    ),
    [isOpen, onClose]
  )

  return renderMain
}

export default ModalMoreInformation
