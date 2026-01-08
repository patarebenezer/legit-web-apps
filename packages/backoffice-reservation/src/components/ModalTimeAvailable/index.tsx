import React, { useMemo, useState, useCallback, useEffect } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, Typography } from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { useGetTimeAvailable } from '../../hooks'
import { RowSelectionState } from '@tanstack/react-table'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useForm } from 'react-hook-form'
import columnVisit from './column'
import * as Utils from '@backoffice/utils'

interface IProps {
  openModal: boolean
  toggle: () => void | undefined
  setTimeAvailable: any
  timeAvailable: string
  outletCode: string
  reservationDate: string
}

export function ModalTimeAvailable(props: IProps) {
  const { openModal, toggle, setTimeAvailable, timeAvailable, outletCode, reservationDate } = props
  const dispatch = useAppDispatch()
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  const { handleSubmit } = useForm<any>()

  const {
    data: listTime,
    refetch,
    isError,
    isFetching,
    isLoading
  } = useGetTimeAvailable({ outletCode, reservationDate })

  useEffect(() => {
    if (openModal) {
      if (timeAvailable) {
        setRowSelection(prevRowSelection => ({
          [timeAvailable]: true
        }))
      } else {
        setRowSelection({})
      }
    }
  }, [openModal, timeAvailable])

  const onSubmit = useCallback(
    (val: any) => {
      if (rowSelection) {
        setTimeAvailable(Object?.keys(rowSelection)?.toString())
        toggle()
      } else {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Choose Time'
          })
        )
      }
    },
    [dispatch, rowSelection, setTimeAvailable, toggle]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth maxWidth='xl'>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Time Available
            </Typography>
            <Typography variant='body2'>Please choose the data correctly</Typography>
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={6}>
              <Grid item xs={12}>
                <MaterialReactTable
                  columns={columnVisit}
                  data={listTime?.data?.data ?? []} //data is undefined on first render
                  initialState={{ showColumnFilters: false, density: 'compact' }}
                  manualPagination
                  enableSorting={false}
                  manualSorting
                  enableStickyHeader
                  enableStickyFooter
                  enablePagination={false}
                  enableColumnFilters={false}
                  enableGlobalFilter={false}
                  enableMultiRowSelection={false}
                  enableDensityToggle={false}
                  enableHiding={false}
                  enableFullScreenToggle={false}
                  muiTableBodyRowProps={() => ({
                    sx: {
                      backgroundColor: '#FFFFFF',
                      cursor: 'pointer'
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
                  positionToolbarAlertBanner='bottom'
                  rowCount={listTime?.data ? listTime?.data?.total : 0}
                  enableRowSelection
                  getRowId={row => row?.time} //give each row a more useful id
                  onRowSelectionChange={setRowSelection} //connect internal row selection state to your own
                  state={{
                    isLoading,
                    showAlertBanner: isError,
                    showProgressBars: isFetching,
                    rowSelection
                  }}
                  muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Box className='demo-space-x'>
              <Button
                color='primary'
                type='submit'
                variant='contained'
                onClick={handleSubmit(values => onSubmit(values))}
              >
                Submit
              </Button>
              <Button onClick={toggle}>Close</Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [openModal, toggle, listTime, isError, isLoading, isFetching, rowSelection, handleSubmit, onSubmit])

  return renderMain
}

export default ModalTimeAvailable
