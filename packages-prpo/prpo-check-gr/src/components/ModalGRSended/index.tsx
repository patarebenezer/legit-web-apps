import { useMemo } from 'react'
import { CardHeader, Dialog, DialogContent, Grid } from '@mui/material'
import TableGRSended from '../TableGRSended'

interface IProps {
  data: any
  toggleModalGRSended: (_val: any) => void
  openModalGRSended: boolean
}

export function ModalGRSended(props: IProps) {
  const { openModalGRSended, toggleModalGRSended, data } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog
          open={openModalGRSended}
          onClose={toggleModalGRSended}
          aria-labelledby='alert-dialog-slide-title'
          fullWidth
          sx={{
            '& .MuiDialog-container': {
              '& .MuiPaper-root': {
                width: '100%',
                maxWidth: '800px'
              }
            }
          }}
        >
          <Grid>
            <DialogContent>
              <CardHeader title='List GR Slip Terkirim' sx={{ borderBottom: 2, borderColor: '#676cf6', mb: 8 }} />
              <TableGRSended listGR={data} />
            </DialogContent>
          </Grid>
        </Dialog>
      </>
    )
  }, [data, openModalGRSended, toggleModalGRSended])

  return renderMain
}

export default ModalGRSended
