import React, { useMemo } from 'react'
import { Dialog, DialogContent, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'
import MaterialReactTable from 'material-react-table'
import columnOutletCount from 'src/pages/columnOutletCount'
import Card from '@mui/material/Card'
import { IDataListOutlet } from 'src/types'

interface IProps {
  openModal: boolean
  toggle: () => void
  data: IDataListOutlet
}

export function ModalOutletCount(props: IProps) {
  const { openModal, toggle, data } = props

  const renderMain = useMemo(() => {
    return (
      <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth maxWidth='md'>
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <Typography variant='h4' component='span' sx={{ mb: 2 }}>
            Outlet List
          </Typography>
        </DialogTitle>
        <DialogContent sx={{ padding: 5 }}>
          <Card>
            <MaterialReactTable
              columns={columnOutletCount()}
              data={data?.data ?? []} //data is undefined on first render
              initialState={{ showColumnFilters: false, density: 'compact', pagination: { pageSize: 5, pageIndex: 0 } }}
              enableColumnActions={false}
              rowCount={data?.totalData ?? 0}
              enableSorting={false}
              enableHiding={false}
              enableDensityToggle={false}
              enableFullScreenToggle={false}
              enableColumnFilters={false}
              enableTopToolbar={false}
              enableStickyHeader
              enableStickyFooter
              muiTableBodyRowProps={() => ({
                sx: {
                  backgroundColor: '#FFFFFF'
                }
              })}
              muiTableHeadRowProps={() => ({
                sx: {
                  backgroundColor: '#F5F5F7'
                }
              })}
            />
          </Card>
          <DialogActions sx={{ mt: 4, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Box>
              <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                Close
              </Button>
            </Box>
          </DialogActions>
        </DialogContent>
      </Dialog>
    )
  }, [data, openModal, toggle])

  return <>{renderMain}</>
}

export default ModalOutletCount
