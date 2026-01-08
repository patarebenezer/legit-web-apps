import React, { FC, useCallback, useEffect, useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState } from '@tanstack/react-table'
import { Card, CardHeader, Breadcrumbs, Typography, Box, Button } from '@mui/material'
import { useAppSelector, useAppDispatch } from 'odoo/src/hooks/useStore'
import { NavigateNext } from '@mui/icons-material'
import Link from 'next/link'
import columns from './column'
import { useRefreshToken, useScheduleGetList, useUpdateScheduler } from 'src/hooks'
import * as odooAuth from '../../../odoo-auth/src/index'
import { Modal } from 'src/components'
import { filterBoolean, filterString } from 'src/utils'
import { Form, dataResponseScheduler } from 'src/types'
import { utilActions } from '../../../odoo-utils/src/index'

const breadcrumbs = [
  <Link key='1' passHref href='/sync-scheduler' color='error'>
    <Typography sx={{ cursor: 'pointer' }} fontWeight={600}>
      Sync Scheduler
    </Typography>
  </Link>
]

const MainPage: FC<{}> = () => {
  const mutation = useRefreshToken()
  const mutationUpdateScheduler = useUpdateScheduler()
  const dispatch = useAppDispatch()

  const authRedux = useAppSelector(state => state.auth?.data)

  const [subType, setSubType] = useState<string>('transaction')
  const [isFetch, setIsFetch] = useState<boolean>(false)

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [openModal, setOpenModal] = useState<boolean>(false)
  const [rowSelected, setRowSelected] = useState<any[]>([])

  const dataTable = useScheduleGetList({
    pageSize: 100,
    page: 0,
    method: filterString('method', columnFilters),
    active: filterBoolean('active', columnFilters)
  })
  const { data, isError, refetch, isFetching, isLoading } = dataTable

  const refreshToken = useCallback(() => {
    mutation.mutate(authRedux.refresh_token, {
      onSuccess: (data: any) => {
        if (data) {
          dispatch(odooAuth.CoreAuthActions.updateToken(data.access_token))
        }
      },
      onError: (err: any) => {
        console.log(err)
      }
    })
  }, [authRedux.refresh_token, dispatch, mutation])

  const updateScheduler = useCallback(
    (val: Form) => {
      setIsFetch(true)
      val.updatedBy = authRedux.username
      mutationUpdateScheduler.mutate(val, {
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
        onError(err: any) {
          dispatch(
            utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Edit Scheduler Error'
            })
          )
          setOpenModal(false)
          setIsFetch(false)
        }
      })
    },
    [authRedux.username, dispatch, mutationUpdateScheduler, refetch]
  )

  const actionButton = useCallback((row: any) => {
    setRowSelected(row)
    setOpenModal(true)
  }, [])

  useEffect(() => {
    if (data) {
      refreshToken()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <Box display='flex' justifyContent={'space-between'} alignItems={'center'} sx={{ paddingRight: 5 }}>
            <CardHeader title='Sync Scheduler' />
            <Box sx={{ display: 'flex', maxHeight: '40px' }}>
              <Box
                sx={{
                  position: 'relative',
                  backgroundColor: '#F1EFEF',
                  boxShadow: '1px 1px 2px rgb(165, 165, 165) inset'
                }}
              >
                <Box
                  sx={{
                    width: '150px',
                    height: '30px',
                    backgroundColor: '#b95b8c',
                    position: 'absolute',
                    boxShadow: '1px 0 1px #b473ff',
                    transition: 'all 0.5s ease',
                    transform: `translateX(${subType === 'transaction' ? 0 : '150px'})`
                  }}
                />
                <Button
                  disableRipple
                  variant='text'
                  sx={{
                    color: subType === 'transaction' ? '#ffffff' : '#b95b8c',
                    '.MuiButton-root': {
                      transition: 'all 0.2s 0.1s ease',
                      fontWeight: 'bold'
                    },
                    width: '150px',
                    height: '30px'
                  }}
                  onClick={() => setSubType('transaction')}
                >
                  Transaction
                </Button>
                <Button
                  disableRipple
                  variant='text'
                  sx={{
                    color: subType === 'master data' ? '#ffffff' : '#b95b8c',
                    '.MuiButton-root': {
                      transition: 'all 0.2s 0.1s ease',
                      fontWeight: 'bold'
                    },
                    width: '150px',
                    height: '30px'
                  }}
                  onClick={() => setSubType('master data')}
                >
                  Master Data
                </Button>
              </Box>
            </Box>
          </Box>
          <MaterialReactTable
            columns={columns(actionButton)}
            data={
              subType === 'master data' && data?.data
                ? data?.data.filter((value: dataResponseScheduler) => {
                    return value.method.includes('scheduler_master_data')
                  })
                : data?.data
                ? data?.data.filter((value: dataResponseScheduler) => {
                    return !value.method.includes('scheduler_master_data')
                  })
                : []
            } //data is undefined on first render
            initialState={{
              columnVisibility: { hours: false, minutes: false, id: false },
              showColumnFilters: true,
              density: 'compact',
              pagination: {
                pageIndex: 0,
                pageSize: 100
              }
            }}
            muiTablePaginationProps={{
              rowsPerPageOptions: [100]
            }}
            enableSorting={false}
            enableHiding={false}
            enableDensityToggle={false}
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
            positionToolbarAlertBanner='bottom'
            rowCount={
              subType === 'master data' && data?.data
                ? data?.data.filter((value: dataResponseScheduler) => {
                    return value.method.includes('scheduler_master_data')
                  }).length
                : data?.data.filter((value: dataResponseScheduler) => {
                    return !value.method.includes('scheduler_master_data')
                  }).length
            }
            state={{
              showProgressBars: isFetching,
              isLoading
            }}
            muiToolbarAlertBannerProps={
              isError
                ? {
                    color: 'error',
                    children: 'Error loading data'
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
          setFormData={(val: Form) => updateScheduler(val)}
          isFetching={isFetch}
        />
      </>
    )
  }, [
    subType,
    actionButton,
    data?.data,
    isFetching,
    isLoading,
    isError,
    openModal,
    rowSelected,
    isFetch,
    updateScheduler
  ])

  return RenderMain
}

export default MainPage
