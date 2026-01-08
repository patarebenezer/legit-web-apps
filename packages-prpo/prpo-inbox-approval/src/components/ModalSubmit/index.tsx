import { useMemo } from 'react'
import { Button, CircularProgress, Dialog, DialogContent, Grid, Typography } from '@mui/material'
import { HelpOutline } from '@mui/icons-material'
interface IProps {
  openModal: boolean
  toggle?: () => void
  actionApprove?: () => void
  actionReject?: () => void
  modalType: string
  btnProcessLoading: boolean
}

export function ModalSubmit(props: IProps) {
  const { openModal, toggle, actionApprove, actionReject, modalType, btnProcessLoading } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <Grid>
            <DialogContent>
              <Grid item xs={12} sx={{ textAlign: 'center', mt: 5 }}>
                <HelpOutline color='primary' sx={{ fontSize: 70 }} />
                {modalType === '1' && (
                  <Typography variant='h6' sx={{ mt: 3 }}>
                    Are you sure to approve this PR Line?
                  </Typography>
                )}
                {modalType === '2' && (
                  <Typography variant='h6' sx={{ mt: 3 }}>
                    Are you sure to reject this PR Line?
                  </Typography>
                )}
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', marginTop: 10, justifyContent: 'center', gap: 3 }}>
                {modalType === '1' && (
                  <>
                    {btnProcessLoading ? (
                      <CircularProgress disableShrink />
                    ) : (
                      <>
                        <Button type='submit' color='primary' variant='contained' size='medium' onClick={actionApprove}>
                          Yes
                        </Button>
                        <Button type='submit' color='error' variant='contained' size='medium' onClick={toggle}>
                          No
                        </Button>
                      </>
                    )}
                  </>
                )}

                {modalType === '2' && (
                  <>
                    {btnProcessLoading ? (
                      <CircularProgress disableShrink />
                    ) : (
                      <>
                        <Button type='submit' color='primary' variant='contained' size='medium' onClick={actionReject}>
                          Yes
                        </Button>
                        <Button type='submit' color='error' variant='contained' size='medium' onClick={toggle}>
                          No
                        </Button>
                      </>
                    )}
                  </>
                )}
              </Grid>
            </DialogContent>
          </Grid>
        </Dialog>
      </>
    )
  }, [openModal, actionApprove, actionReject, toggle, modalType, btnProcessLoading])

  return renderMain
}

export default ModalSubmit
