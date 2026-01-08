import { useMemo } from 'react'
import { Button, Dialog, DialogContent, Grid, Typography } from '@mui/material'
import { HelpOutline, Save } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

interface IProps {
  openModal: boolean
  toggle?: () => void
  actionSelect?: () => void
  itemSelect?: any
  isDeleteVendor?: boolean
  isDeleteLine?: boolean
  isTriggerDelete?: boolean
  isDeleteLine?: boolean
}

export function ModalConfirm(props: IProps) {
  const { openModal, toggle, actionSelect, itemSelect, isDeleteVendor, isTriggerDelete, isDeleteLine } = props
  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <Grid>
            <DialogContent>
              <Grid item xs={12} sx={{ textAlign: 'center', mt: 5 }}>
                <HelpOutline color='primary' sx={{ fontSize: 70 }} />
                <Typography variant='h5' sx={{ mt: 2 }}>
                  {isDeleteVendor
                    ? 'Are you sure want to delete Vendor ?'
                    : isDeleteLine
                    ? 'Are you sure want to delete RFQ Line'
                    : 'Is this correct ?'}
                </Typography>
                {!isDeleteVendor && !isDeleteLine ? (
                  <Typography variant='body1' sx={{ mt: 1, fontStyle: 'italic' }}>
                    {itemSelect?.vendor_code} - {itemSelect?.vendor_name}
                  </Typography>
                ) : null}
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', marginTop: 10, justifyContent: 'center', gap: 5 }}>
                <>
                  {(isDeleteVendor || isDeleteLine) && isTriggerDelete ? (
                    <LoadingButton
                      loading
                      loadingPosition='start'
                      startIcon={<Save />}
                      variant='contained'
                      size='medium'
                    >
                      Yes
                    </LoadingButton>
                  ) : (
                    <Button type='submit' color='primary' variant='contained' size='medium' onClick={actionSelect}>
                      Yes
                    </Button>
                  )}
                  <Button type='submit' color='error' variant='contained' size='medium' onClick={toggle}>
                    No
                  </Button>
                </>
              </Grid>
            </DialogContent>
          </Grid>
        </Dialog>
      </>
    )
  }, [
    openModal,
    toggle,
    isDeleteVendor,
    isDeleteLine,
    itemSelect?.vendor_code,
    itemSelect?.vendor_name,
    isTriggerDelete,
    actionSelect
  ])

  return renderMain
}

export default ModalConfirm
