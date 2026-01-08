import React, { useMemo } from 'react'
import { Dialog, DialogContent, Grid, Box, Typography } from '@mui/material'
import { DropzoneCsv } from '../index'
import { FileDownload } from '@mui/icons-material'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'

interface IProps {
  openModal: boolean
  toggle: () => void | undefined
  setLinkDocument: any
  linkDocument: any
}

export function ModalUplad(props: IProps) {
  const { openModal, toggle, linkDocument, setLinkDocument } = props
  const dispatch = useAppDispatch()

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogContent>
            <Grid container spacing={6}>
              <Grid item xs={12}>
                <DropzoneCsv setLinkImage={setLinkDocument} linkImage={linkDocument} toggle={toggle} />
              </Grid>
              <Grid item xs={12}>
                <Box
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    margin: '10px',
                    gap: '5px',
                    alignItems: 'center',
                    textDecoration: 'none'
                  }}
                  component='a'
                  href='https://storage.googleapis.com/legit-group-fooma-assets-bucket/files/template_generate_group.csv'
                >
                  <FileDownload sx={{ color: '#26C6F9' }} />
                  <Typography
                    sx={{
                      fontWeight: 500,
                      fontSize: '16px',
                      color: '#26C6F9',
                      cursor: 'pointer',
                      '&:hover': { textDecoration: 'underline' }
                    }}
                  >
                    Download Template Here
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </DialogContent>
        </Dialog>
      </>
    )
  }, [openModal, toggle, linkDocument, setLinkDocument])

  return renderMain
}

export default ModalUplad
