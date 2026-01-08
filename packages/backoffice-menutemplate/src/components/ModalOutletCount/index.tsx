import React, { useCallback, useMemo, useState } from 'react'
import {
  Dialog,
  DialogTitle,
  Typography,
  DialogActions,
  Button,
  Box,
  DialogContent,
  DialogContentText,
  Card
} from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { columns } from './columns'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  openModal: boolean
  toggle?: () => void
  dataOutlet?: any
}

export function ModalOutletCount(props: IProps) {
  const { openModal, toggle, dataOutlet } = props

  const { data } = dataOutlet
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 5
  })
  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog
          open={openModal}
          onClose={toggle}
          aria-labelledby='alert-dialog-title'
          aria-describedby='alert-dialog-description'
          fullWidth
          maxWidth='sm'
        >
          <DialogTitle>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant='h5' component='h6'>
                Outlet List
              </Typography>
            </Box>
          </DialogTitle>
          <DialogContent>
            <DialogContentText>
              <Card>
                <MaterialReactTable
                  columns={columns(pagination.pageIndex, pagination.pageSize)}
                  data={data?.data ?? []}
                  initialState={{
                    showColumnFilters: false,
                    density: 'compact',
                    pagination: { pageSize: 5, pageIndex: 0 }
                  }}
                  onPaginationChange={handleChangePagination}
                  state={{ pagination }}
                  enableColumnActions={false}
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
                  muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                />
              </Card>
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button variant='outlined' onClick={toggle}>
              Close
            </Button>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [openModal, toggle, pagination, data?.data, handleChangePagination])

  return renderMain
}

export default ModalOutletCount
