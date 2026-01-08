import { useCallback, useMemo } from 'react'
import { ContentCopyOutlined } from '@mui/icons-material'
import { Dialog, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'

interface IProps {
  isModalDuplicateOpen: boolean
  toggleModalDuplicate?: () => void
  onSubmitDuplicate: () => void
}

export function ModalDuplicate(props: IProps) {
  const { isModalDuplicateOpen, toggleModalDuplicate, onSubmitDuplicate } = props

  const onSubmit = useCallback(() => {
    onSubmitDuplicate()
  }, [onSubmitDuplicate])

  const renderMain = useMemo(() => {
    return (
      <Dialog
        open={isModalDuplicateOpen}
        onClose={toggleModalDuplicate}
        aria-labelledby='alert-dialog-slide-title'
        fullWidth
      >
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <ContentCopyOutlined sx={{ width: '81px', height: '81px' }} color='primary' />
          <Typography sx={{ marginTop: '20px', mx: '50px' }} variant='h4'>
            Are you sure you want to copy this template ?
          </Typography>
          <Typography sx={{ marginTop: '2px', mx: '30px' }} variant='subtitle1'>
            You will not able to restore duplicate
          </Typography>
        </DialogTitle>
        <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
          <Box className='demo-space-x'>
            <Button size='large' color='primary' variant='contained' onClick={onSubmit}>
              Yes, Duplicate
            </Button>
            <Button size='large' color='secondary' variant='outlined' onClick={toggleModalDuplicate}>
              Cancel
            </Button>
          </Box>
        </DialogActions>
      </Dialog>
    )
  }, [isModalDuplicateOpen, onSubmit, toggleModalDuplicate])

  return renderMain
}

export default ModalDuplicate
