// ** React Imports
import { useMemo } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

// ** Third Party Imports
import { Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material'
import { Close } from '@mui/icons-material'

type ModalUploadProps = {
  openModal: boolean
  toggle: () => void
}

const ModalInventoryAlert = (props: ModalUploadProps) => {
  const { openModal, toggle } = props

  const renderContent = useMemo(() => {
    return (
      <Dialog open={openModal} onClose={toggle} fullWidth maxWidth='sm'>
        <DialogTitle display='flex' justifyContent='space-between' alignItems='center'>
          <Box>Inventory Level Type</Box>
          <IconButton onClick={toggle}>
            <Close color='secondary' />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Typography fontWeight='600' mb={2}>
            Automatic Update Menu Status + Alert
          </Typography>
          <Typography color='#4C4E64AD'>
            If the inventory of a menu item <u>is below threshold for alert</u>, then the status of the menu item will
            automatically become OOS (out of stock).
          </Typography>
          <Typography mb={4} color='#4C4E64AD'>
            This will also automatically informs to selected WhatsApp Group for OOS information.
          </Typography>
          <Typography fontWeight='600' mb={2}>
            No inventory level
          </Typography>
          <Typography color='#4C4E64AD'>Menu item will not have automatic out of stock function.</Typography>
        </DialogContent>
      </Dialog>
    )
  }, [openModal, toggle])

  return renderContent
}

export default ModalInventoryAlert
