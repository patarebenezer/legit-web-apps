import React, { useMemo, useState, useCallback, useEffect } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, Typography } from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { useGetTableAvailable } from '../../hooks'
import { RowSelectionState } from '@tanstack/react-table'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useForm } from 'react-hook-form'
import columnVisit from './column'
import * as Utils from '@backoffice/utils'

interface IProps {
  openModal: boolean
  toggle: () => void | undefined
  setTableAvailable: any
  setTableAvailableName: any
  tableAvailable: string
  outletCode: string
  reservationDate: string
  reserVationTime: string
}

export function ModalTableAvailable(props: IProps) {
  const {
    openModal,
    toggle,
    setTableAvailable,
    tableAvailable,
    outletCode,
    reservationDate,
    reserVationTime,
    setTableAvailableName
  } = props
  const dispatch = useAppDispatch()
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const { handleSubmit } = useForm<any>()

  const {
    data: listTable,
    refetch,
    isError,
    isFetching,
    isLoading
  } = useGetTableAvailable({ outletCode, reservationDate, reserVationTime })

  useEffect(() => {
    if (openModal) {
      if (!reserVationTime) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Choose a Reservation Time First'
          })
        )
        toggle()
      }
      if (tableAvailable) {
        setRowSelection(prevRowSelection => ({
          [tableAvailable]: true
        }))
      } else {
        setRowSelection({})
      }
    }
  }, [openModal, tableAvailable])

  const flattenAvailableTables = (tableSection: any) => {
    const { tableSectionID, tableSectionName, tableSectionStatus } = tableSection
    return tableSection.table
      .filter((table: any) => table.tableStatusClass === 'available')
      .map(({ tableID, tableName, tableTypeName }: any) => ({
        tableID,
        tableName,
        tableTypeName,
        tableSectionID,
        tableSectionName,
        tableSectionStatus
      }))
  }

  const flattenedAvailableTables = listTable?.data?.data?.reservationTableSection.flatMap(flattenAvailableTables)

  const onSubmit = useCallback(
    (val: any) => {
      if (rowSelection) {
        setTableAvailable(Object?.keys(rowSelection)?.toString())
        setTableAvailableName(
          flattenedAvailableTables?.find(
            (item: any) => item?.tableID === Number(Object?.keys(rowSelection)?.toString())
          )?.tableName +
            ' ' +
            flattenedAvailableTables?.find(
              (item: any) => item?.tableID === Number(Object?.keys(rowSelection)?.toString())
            )?.tableSectionName
        )
        toggle()
      } else {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Choose Table'
          })
        )
      }
    },
    [dispatch, flattenedAvailableTables, rowSelection, setTableAvailable, setTableAvailableName, toggle]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth maxWidth='xl'>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Table Available
            </Typography>
            <Typography variant='body2'>Please choose the data correctly</Typography>
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={6}>
              <Grid item xs={12}>
                <MaterialReactTable
                  columns={columnVisit}
                  data={flattenedAvailableTables ?? []} //data is undefined on first render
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
                  rowCount={flattenedAvailableTables ? flattenedAvailableTables?.length : 0}
                  enableRowSelection
                  getRowId={row => row?.tableID} //give each row a more useful id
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
  }, [
    openModal,
    toggle,
    flattenedAvailableTables,
    isError,
    isLoading,
    isFetching,
    rowSelection,
    handleSubmit,
    onSubmit
  ])

  return renderMain
}

export default ModalTableAvailable
