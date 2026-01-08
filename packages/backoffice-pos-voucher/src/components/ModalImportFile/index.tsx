import React, { useMemo } from 'react'
import { Dialog, DialogContent, Grid, Box, Typography, Button } from '@mui/material'
import { FileDownload } from '@mui/icons-material'
import DropzoneCsv from '../DropzoneCsv'

interface IProps {
  openModal: boolean
  toggle: () => void | undefined
  setLinkDocument: any
  linkDocument: any
  submitFile: any
}

export function ModalImportFile(props: IProps) {
  const { openModal, toggle, linkDocument, setLinkDocument, submitFile } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogContent>
            <Grid container spacing={6}>
              <Grid item xs={12}>
                <DropzoneCsv setLinkImage={setLinkDocument} linkImage={linkDocument} />
              </Grid>
              {!linkDocument ? (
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
                    href='https://storage.googleapis.com/legit-group-fooma-assets-bucket/files/template_inject_voucher.csv'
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
              ) : (
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItem: 'center' }}>
                    <Button
                      variant='outlined'
                      color='secondary'
                      sx={{ mr: 2 }}
                      onClick={() => {
                        toggle()
                      }}
                    >
                      Cancel
                    </Button>
                    <Button variant='contained' color='primary' sx={{ mr: 2 }} onClick={() => submitFile()}>
                      Upload
                    </Button>
                  </Box>
                </Grid>
              )}
            </Grid>
          </DialogContent>
        </Dialog>
      </>
    )
  }, [submitFile, openModal, toggle, linkDocument, setLinkDocument])

  return renderMain
}

export default ModalImportFile
