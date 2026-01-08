import React, { useMemo } from 'react'
import { Dialog, DialogContent, Box, Grid, Typography } from '@mui/material'
import { CloseOutlined, ErrorOutlined } from '@mui/icons-material'

interface IProps {
  openModal: boolean
  toggle: (_event?: any, _reason?: any) => void
  errorMessage?: string
}

export function ModalError(props: IProps) {
  const { openModal, toggle, errorMessage } = props
  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} maxWidth='xs'>
          <DialogContent>
            <Grid container>
              <Grid item xs={12}>
                <Box display={'flex'} justifyContent={'flex-end'}>
                  <CloseOutlined onClick={toggle} sx={{ cursor: 'pointer' }} />
                </Box>
              </Grid>
              <Grid item xs={12} display={'flex'} justifyContent={'center'} marginBottom={5}>
                <ErrorOutlined sx={{ width: 75, height: 75, color: 'red' }} />
              </Grid>
              <Grid item xs={12} display={'flex'} justifyContent='center'>
                <Typography variant='body1' textAlign={'center'}>
                  {errorMessage
                    ? errorMessage
                    : `cannot access local variable 'companyId' where it is not associated with a value`}
                </Typography>
              </Grid>
            </Grid>
          </DialogContent>
        </Dialog>
      </>
    )
  }, [errorMessage, openModal, toggle])

  return renderMain
}

export default ModalError
