import { useMemo } from 'react'
import { Dialog, DialogContent, DialogTitle, Grid, Typography } from '@mui/material'
interface IProps {
  openModal: boolean
  toggle?: (row: any) => void
  row?: any
  listDataAttachment: any[]
}

export function ModalAttachment(props: IProps) {
  const { openModal, toggle, row, listDataAttachment } = props
  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle id='scroll-dialog-title'>
            ATTACHMENT{' '}
            <span style={{ fontSize: '14px' }}>
              {row?.req_num_desc} - {row?.req_line}
            </span>
          </DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={1} sx={{ mt: -3 }}>
              {listDataAttachment && listDataAttachment.length
                ? listDataAttachment.map((item: any) => (
                    <Grid item xs={12}>
                      <Typography variant='body2' sx={{ mt: 1 }}>
                        <a href={`${item.fullpath}`} target='_blank' className='guidance_link'>
                          {item.filename}
                        </a>
                      </Typography>
                    </Grid>
                  ))
                : null}
            </Grid>
          </DialogContent>
        </Dialog>
      </>
    )
  }, [openModal, toggle, row?.req_num_desc, row?.req_line, listDataAttachment])

  return renderMain
}

export default ModalAttachment
