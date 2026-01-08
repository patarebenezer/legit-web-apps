import { useEffect, useMemo, useState } from 'react'
import { Button, Dialog, DialogContent, DialogContentText, DialogTitle, Grid, TextField } from '@mui/material'
import { useAppSelector } from 'prpo/src/hooks/useStore'
interface IProps {
  setFormData: (_val: any) => void
  openModal: boolean
  toggle?: (row: any) => void
  row?: any
}

export function ModalNotes(props: IProps) {
  const { openModal, toggle, row, setFormData } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const [valueNotes, setValueNotes] = useState<string>(row?.remarks)
  const [btnUpdate, setBtnUpdate] = useState<boolean>(true)

  useEffect(() => {
    setBtnUpdate(true)
  }, [openModal, setBtnUpdate])

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle id='scroll-dialog-title'>
            NOTES{' '}
            <span style={{ fontSize: '14px' }}>
              {row?.req_num_desc} - {row?.req_line}
            </span>
          </DialogTitle>
          <DialogContent dividers>
            {userData.user_role !== 'R004' ? (
              <DialogContentText id='scroll-dialog-description'>{row?.remarks}</DialogContentText>
            ) : (
              <>
                <TextField
                  type='text'
                  size='small'
                  defaultValue={row?.remarks}
                  multiline
                  rows={5}
                  disabled={false}
                  fullWidth
                  color='primary'
                  onChange={e => {
                    setValueNotes(e.target.value)
                    setBtnUpdate(false)
                  }}
                />
                <Grid item xs={12} sx={{ display: 'flex', marginTop: 3, justifyContent: 'center', gap: 3 }}>
                  <>
                    <Button
                      type='button'
                      color='primary'
                      variant='contained'
                      size='medium'
                      disabled={btnUpdate}
                      onClick={() => {
                        const newValue = { ...row }
                        newValue.remarks = valueNotes
                        setFormData(newValue)
                      }}
                    >
                      Update
                    </Button>
                    <Button type='submit' color='error' variant='contained' size='medium' onClick={toggle}>
                      Cancel
                    </Button>
                  </>
                </Grid>
              </>
            )}
          </DialogContent>
        </Dialog>
      </>
    )
  }, [openModal, toggle, row, userData.user_role, btnUpdate, valueNotes, setFormData])

  return renderMain
}

export default ModalNotes
