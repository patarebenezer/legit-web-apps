import { useMemo, useState } from 'react'
import { Button, Dialog, DialogContent, DialogContentText, DialogTitle, Grid, TextField } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'

interface IProps {
  openModal: boolean
  toggle?: (row: any) => void
  approvalType: string
  actionNotes: (val: string) => void
  onApprove: any
  isLoadingAction: boolean
}

export function ModalApproval(props: IProps) {
  const { openModal, toggle, approvalType, actionNotes, onApprove, isLoadingAction } = props
  const [btnActionDisabled, setBtnActionDisabled] = useState<boolean>(true)

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle id='scroll-dialog-title'>{approvalType === 'Approved' ? 'NOTES' : 'REASON'}</DialogTitle>
          <DialogContent dividers>
            <DialogContentText id='scroll-dialog-description'>
              <TextField
                type='text'
                size='small'
                //   defaultValue={row?.remarks}
                multiline
                rows={5}
                disabled={false}
                fullWidth
                color='primary'
                onBlur={e => actionNotes(e.target.value)}
                onChange={(e: any) => {
                  if (e.target.value === '') {
                    setBtnActionDisabled(true)
                  } else {
                    setBtnActionDisabled(false)
                  }
                }}
              />
              <Grid item xs={12} sx={{ textAlign: 'right', mt: 5 }}>
                {approvalType === 'Approved' ? (
                  <>
                    {isLoadingAction ? (
                      <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                        Approve
                      </LoadingButton>
                    ) : (
                      <Button type='submit' color='primary' variant='contained' size='medium' onClick={onApprove}>
                        Approve
                      </Button>
                    )}
                  </>
                ) : (
                  <>
                    {isLoadingAction ? (
                      <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                        Reject
                      </LoadingButton>
                    ) : (
                      <Button
                        type='submit'
                        color='error'
                        variant='contained'
                        size='medium'
                        onClick={() => {
                          onApprove()
                          setBtnActionDisabled(true)
                        }}
                        disabled={btnActionDisabled}
                      >
                        Reject
                      </Button>
                    )}
                  </>
                )}
              </Grid>
            </DialogContentText>
          </DialogContent>
        </Dialog>
      </>
    )
  }, [
    openModal,
    toggle,
    approvalType,
    actionNotes,
    onApprove,
    setBtnActionDisabled,
    btnActionDisabled,
    isLoadingAction
  ])

  return renderMain
}

export default ModalApproval
