import React, { useMemo, useState, useCallback, useEffect } from 'react'
import { Dialog, DialogContent, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'
import { IListOutletCount } from 'src/types'
import MaterialReactTable from 'material-react-table'
import columnOutletCount from 'src/pages/columnOutletCount'
import Card from '@mui/material/Card'
import { useGetListOutletCount } from 'src/hooks'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  openModal: boolean
  toggle: () => void
  id: string
}

export function ModalOutletCount(props: IProps) {
  const { openModal, toggle, id } = props

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 5
  })

  const {
    data: listOutlet,
    refetch: refetchListOutlet,
    remove: removeListOutlet,
    isFetching,
    isError,
    isLoading
  } = useGetListOutletCount({ id, pagination })

  useEffect(() => {
    if (id && pagination && openModal) {
      removeListOutlet()
      refetchListOutlet()
    }
  }, [id, openModal, pagination, refetchListOutlet, removeListOutlet])

  useEffect(() => {
    if (!openModal) {
      removeListOutlet()
      setPagination({
        pageIndex: 0,
        pageSize: 5
      })
    }
  }, [openModal, removeListOutlet])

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
          <Card>
            <MaterialReactTable
              columns={columnOutletCount(pagination.pageIndex, pagination.pageSize)}
              data={(listOutlet?.data?.data as IListOutletCount[]) ?? []}
              rowCount={listOutlet?.data?.totalData ?? 0}
              initialState={{
                showColumnFilters: false,
                density: 'compact',
                pagination: {
                  pageIndex: 0,
                  pageSize: 5
                }
              }}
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
              muiToolbarAlertBannerProps={
                isError
                  ? {
                      color: 'error',
                      children: 'Error loading data'
                    }
                  : undefined
              }
              state={{
                pagination,
                isLoading,
                showProgressBars: isFetching,
                showAlertBanner: isError
              }}
              manualPagination
              onPaginationChange={handleChangePagination}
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
  }, [
    handleChangePagination,
    isError,
    isFetching,
    isLoading,
    listOutlet?.data?.data,
    listOutlet?.data?.totalData,
    openModal,
    pagination,
    toggle
  ])

  return <>{renderMain}</>
}

export default ModalOutletCount
