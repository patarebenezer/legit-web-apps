import { useMemo } from 'react'
import { Button, Dialog, DialogContent, Grid, Typography } from '@mui/material'
import { HelpOutline } from '@mui/icons-material'
interface IProps {
  openModal: boolean
  toggle?: () => void
  actionApprove?: () => void
}

export function ModalSubmit(props: IProps) {
  const { openModal, toggle, actionApprove } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <Grid>
            <DialogContent>
              <Grid item xs={12} sx={{ textAlign: 'center', mt: 5 }}>
                <HelpOutline color='primary' sx={{ fontSize: 70 }} />
                <Typography variant='h6' sx={{ mt: 3 }}>
                  Are you sure to change status?
                </Typography>
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', marginTop: 10, justifyContent: 'center', gap: 3 }}>
                <Button type='submit' color='primary' variant='contained' size='medium' onClick={actionApprove}>
                  Yes
                </Button>
                <Button type='submit' color='error' variant='contained' size='medium' onClick={toggle}>
                  No
                </Button>
              </Grid>
            </DialogContent>
          </Grid>
        </Dialog>
      </>
    )
  }, [openModal, actionApprove, toggle])

  return renderMain
}

export default ModalSubmit
