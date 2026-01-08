import React, { useMemo, useState, useCallback } from 'react'
import { Dialog, DialogContent, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'
import type { PaginationState } from '@tanstack/react-table'

import MaterialReactTable from 'material-react-table'
import columnOutletCount from 'src/pages/columnOutletCount'
import { useGetListOutletCount } from '../../hooks'

interface IProps {
  openModal: boolean
  toggle: () => void
  id: string
}

export function ModalOutletCount(props: IProps) {
  const { openModal, toggle, id } = props

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const dataTable = useGetListOutletCount({
    pagination,
    payload: {
      id: id
    },
    enabled: openModal
  })
  const { data, isError, isFetching, isLoading } = dataTable

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const renderMain = useMemo(() => {
    return (
      <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth maxWidth='md'>
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <Typography variant='h4' component='span' sx={{ mb: 2 }}>
            Outlet List
          </Typography>
        </DialogTitle>
        <DialogContent sx={{ padding: 5 }}>
          <MaterialReactTable
            columns={columnOutletCount(pagination.pageIndex, pagination.pageSize)}
            data={data?.data ?? []}
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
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
            positionToolbarAlertBanner='bottom'
            onPaginationChange={handleChangePagination}
            rowCount={data?.totalData ?? 0}
            state={{
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />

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
  }, [
    openModal,
    toggle,
    pagination,
    data?.data,
    data?.totalData,
    handleChangePagination,
    isLoading,
    isError,
    isFetching
  ])

  return <>{renderMain}</>
}

export default ModalOutletCount
