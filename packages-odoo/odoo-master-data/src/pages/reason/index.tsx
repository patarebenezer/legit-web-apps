import React, { FC, useCallback, useMemo, useState, useEffect } from 'react'
import MaterialReactTable from 'material-react-table'
import type { PaginationState, ColumnFiltersState } from '@tanstack/react-table'
import columns from './column'
import { Card, CardHeader, Breadcrumbs, Typography, Grid, Button } from '@mui/material'
import { NavigateNext } from '@mui/icons-material'
import { useRefreshToken, useGetReason, useGetAccount, useCreateReason, useUpdateReason } from 'src/hooks'
import { useAppSelector, useAppDispatch } from 'odoo/src/hooks/useStore'
import { filterBoolean, filterString, refreshToken } from 'src/utils'
import { Modal } from 'src/components'
import { IListColumnReason, bodyParamsCreateReason, bodyParamsUpdateReason, dataResponseAccount } from 'src/types'
import { uniqBy } from 'lodash'
import { utilActions } from '../../../../odoo-utils/src/index'

const breadcrumbs = [
  <Typography key='1' fontWeight='600'>
    Reason
  </Typography>
]

const MainPage: FC<{}> = () => {
  const mutation = useRefreshToken()
  const createReasonMutation = useCreateReason()
  const updateReasonMutation = useUpdateReason()

  const dispatch = useAppDispatch()

  const authRedux = useAppSelector(state => state.auth?.data)

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [openModal, setOpenModal] = useState<boolean>(false)
  const [isAdd, setIsAdd] = useState<boolean>(false)
  const [isFetch, setIsFetch] = useState<boolean>(false)
  const [rowSelected, setRowSelected] = useState<IListColumnReason>({})
  const [optionCoa, setOptionCoa] = useState<dataResponseAccount[]>()

  const dataTable = useGetReason({
    pageSize: pagination.pageSize,
    page: pagination.pageIndex,
    code: filterString('code', columnFilters),
    coa: filterString('coa', columnFilters),
    reason: filterString('reason', columnFilters),
    active: filterBoolean('active', columnFilters)
  })
  const { data, isError, refetch, isFetching, isLoading } = dataTable

  const { data: dataCoa } = useGetAccount({})

  const createReason = useCallback(
    (val: bodyParamsCreateReason) => {
      setIsFetch(true)
      val.description = ''
      val.createdBy = authRedux.username
      createReasonMutation.mutate(val, {
        onSuccess: (data: any) => {
          if (data.code === 201) {
            dispatch(
              utilActions.UtilsShowAlert({
                type: 'success',
                msg: data.message
              })
            )
          } else {
            dispatch(
              utilActions.UtilsShowAlert({
                type: 'error',
                msg: data.message
              })
            )
          }
          setOpenModal(false)
          refetch()
          setIsFetch(false)
        },
        onError() {
          dispatch(
            utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Add reason error'
            })
          )
          setOpenModal(false)
          setIsFetch(false)
        }
      })
    },
    [authRedux.username, createReasonMutation, dispatch, refetch]
  )

  const updateReason = useCallback(
    (val: bodyParamsUpdateReason) => {
      setIsFetch(true)
      val.description = ''
      val.createdBy = authRedux.username
      updateReasonMutation.mutate(val, {
        onSuccess: (data: any) => {
          if (data.code === 204) {
            dispatch(
              utilActions.UtilsShowAlert({
                type: 'success',
                msg: data.message
              })
            )
          } else {
            dispatch(
              utilActions.UtilsShowAlert({
                type: 'error',
                msg: data.message
              })
            )
          }
          setOpenModal(false)
          refetch()
          setIsFetch(false)
        },
        onError() {
          dispatch(
            utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Update reason error'
            })
          )
          setOpenModal(false)
          setIsFetch(false)
        }
      })
    },
    [authRedux.username, dispatch, refetch, updateReasonMutation]
  )

  const handleAddReasonButton = useCallback(() => {
    setOpenModal(true)
    setIsAdd(true)
    setRowSelected({})
  }, [])

  const actionButton = useCallback((row: any) => {
    setRowSelected(row)
    setOpenModal(true)
    setIsAdd(false)
  }, [])

  useEffect(() => {
    if (data) {
      refreshToken(mutation, authRedux.refresh_token, dispatch)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data])

  useEffect(() => {
    const option = uniqBy(dataCoa?.data, 'code')
    setOptionCoa(option)
  }, [dataCoa?.data])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <Grid container spacing={5} sx={{ pr: 5 }}>
            <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <CardHeader title='Reason' />
              <Button
                variant='contained'
                sx={{ backgroundColor: '#b95b8c', color: '#fff', ':hover': { backgroundColor: '#a02866' } }}
                color='inherit'
                size='small'
                onClick={handleAddReasonButton}
              >
                Add
              </Button>
            </Grid>
          </Grid>
          <MaterialReactTable
            columns={columns(actionButton)}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{ columnVisibility: { id: false }, showColumnFilters: true, density: 'compact' }}
            manualPagination
            enableSorting={false}
            enableHiding={false}
            enableDensityToggle={false}
            enableGlobalFilter={false}
            enableFullScreenToggle={false}
            enableStickyHeader
            enableStickyFooter
            muiLinearProgressProps={({}) => ({
              color: 'inherit',
              sx: { color: '#b95b8c !important' }
            })}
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
            onColumnFiltersChange={setColumnFilters}
            onPaginationChange={setPagination}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.totalFilter ?? 0}
            state={{
              pagination,
              showProgressBars: isFetching,
              isLoading,
              showAlertBanner: isError
            }}
            muiToolbarAlertBannerProps={
              isError
                ? {
                    color: 'error',
                    children: 'Error loading data, try to sync the data'
                  }
                : undefined
            }
            muiTableContainerProps={{ sx: { maxHeight: '450px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />
        </Card>
        <Modal
          openModal={openModal}
          toggle={() => setOpenModal(false)}
          rowSelected={rowSelected}
          dataCoa={optionCoa}
          isAdd={isAdd}
          setFormData={(val: any) => (isAdd ? createReason(val) : updateReason(val))}
          isFetch={isFetch}
        />
      </>
    )
  }, [
    handleAddReasonButton,
    actionButton,
    data?.data,
    data?.totalFilter,
    pagination,
    isFetching,
    isLoading,
    isError,
    openModal,
    rowSelected,
    optionCoa,
    isAdd,
    isFetch,
    createReason,
    updateReason
  ])

  return RenderMain
}

export default MainPage
