import { useMemo } from 'react'
import { CardHeader, Dialog, DialogContent, Grid } from '@mui/material'
import TableGRInfo from '../TableGRInfo'

interface IProps {
  data: any
  toggleModalGRInfo: (_val: any) => void
  openModalGRInfo: boolean
}

export function ModalGRInfo(props: IProps) {
  const { openModalGRInfo, toggleModalGRInfo, data } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog
          open={openModalGRInfo}
          onClose={toggleModalGRInfo}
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
              <CardHeader title='List GR' sx={{ borderBottom: 2, borderColor: '#676cf6', mb: 8 }} />
              <TableGRInfo listGR={data} />
            </DialogContent>
          </Grid>
        </Dialog>
      </>
    )
  }, [data, openModalGRInfo, toggleModalGRInfo])

  return renderMain
}

export default ModalGRInfo
