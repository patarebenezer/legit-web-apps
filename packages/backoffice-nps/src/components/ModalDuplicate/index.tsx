import { useCallback, useMemo } from 'react'
import { ContentCopyOutlined } from '@mui/icons-material'
import { Dialog, DialogTitle, Typography, DialogActions, Button, Box, LinearProgress } from '@mui/material'

interface IProps {
  openModal: boolean
  toggle?: () => void
  isLoading: boolean
  onSubmitDuplicate: () => void
}

export function ModalDuplicate(props: IProps) {
  const { openModal, toggle, isLoading, onSubmitDuplicate } = props

  const onSubmit = useCallback(() => {
    onSubmitDuplicate()
  }, [onSubmitDuplicate])

  const renderMain = useMemo(() => {
    return (
      <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
        {isLoading && <LinearProgress />}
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
            <Button disabled={isLoading} size='large' color='primary' variant='contained' onClick={onSubmit}>
              Yes, Duplicate
            </Button>
            <Button disabled={isLoading} size='large' color='secondary' variant='outlined' onClick={toggle}>
              Cancel
            </Button>
          </Box>
        </DialogActions>
      </Dialog>
    )
  }, [openModal, toggle, isLoading, onSubmit])

  return renderMain
}

export default ModalDuplicate
