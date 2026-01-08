import React, { useMemo, useState, useCallback, useEffect } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, Typography } from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { useGetVisitPurpose } from '../../hooks'
import { RowSelectionState } from '@tanstack/react-table'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useForm } from 'react-hook-form'
import columnVisit from './column'
import * as Utils from '@backoffice/utils'

interface IProps {
  openModal: boolean
  toggle: () => void | undefined
  setVisitPurpose: any
  setVisitPurposeName: any
  visitPurpose: string
  outletCode: string
}

export function ModalVisitPurpose(props: IProps) {
  const { openModal, toggle, setVisitPurpose, visitPurpose, outletCode, setVisitPurposeName } = props
  const dispatch = useAppDispatch()
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  const { handleSubmit } = useForm<any>()

  const { data: listVisitPurpose, refetch, isError, isFetching, isLoading } = useGetVisitPurpose({ outletCode })

  useEffect(() => {
    if (openModal) {
      if (visitPurpose) {
        setRowSelection(prevRowSelection => ({
          [visitPurpose]: true
        }))
      } else {
        setRowSelection({})
      }
    }
  }, [openModal, visitPurpose])

  const onSubmit = useCallback(
    (val: any) => {
      if (rowSelection) {
        setVisitPurpose(Object?.keys(rowSelection)?.toString())
        setVisitPurposeName(
          listVisitPurpose?.data?.data?.find(
            (item: any) => item?.visitPurposeID === Object?.keys(rowSelection)?.toString()
          )?.visitPurposeName
        )
        toggle()
      } else {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Choose Visit Purpose'
          })
        )
      }
    },
    [dispatch, listVisitPurpose?.data?.data, rowSelection, setVisitPurpose, setVisitPurposeName, toggle]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth maxWidth='xl'>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Add Visit Purpose
            </Typography>
            <Typography variant='body2'>Please choose the data correctly</Typography>
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={6}>
              <Grid item xs={12}>
                <MaterialReactTable
                  columns={columnVisit}
                  data={listVisitPurpose?.data?.data ?? []} //data is undefined on first render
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
                  rowCount={listVisitPurpose?.data ? listVisitPurpose?.data?.total : 0}
                  enableRowSelection
                  getRowId={row => row?.visitPurposeID} //give each row a more useful id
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
  }, [openModal, toggle, listVisitPurpose, isError, isLoading, isFetching, rowSelection, handleSubmit, onSubmit])

  return renderMain
}

export default ModalVisitPurpose
