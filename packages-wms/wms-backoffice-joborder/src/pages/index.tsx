/* React Imports */
import React, { useContext, useCallback, useMemo, useState } from 'react'

/* MUI Imports */
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardHeader,
  IconButton,
  Stack,
  Tooltip,
  Typography
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, Refresh } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import MaterialReactTable from 'material-react-table'
import Link from 'next/link'
import columns from './column'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { useAddJobPickList, useGetListTable } from 'src/hooks'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'

/* Type Imports */
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import type { IListJobOrder } from 'src/types'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/job-order' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Production</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Job Order
  </Typography>
]

const MainPage: React.FC = () => {
  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)

  /* States */
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [selectedJobOrderIds, setSelectedJobOrderIds] = useState<string[]>([])

  /* Mutations */
  const mutation = useAddJobPickList()

  /* Queries */
  const dataTable = useGetListTable({
    columnFilters,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  /* Functions */
  const handleCreateJobPickList = useCallback(() => {
    try {
      mutation.mutate(
        {
          jobOrderIdList: selectedJobOrderIds.map(id => ({
            jobOrderId: id
          }))
        },
        {
          onSuccess(data) {
            if (data) {
              // set notif success and middleware listen this event
              refetch()
              setSelectedJobOrderIds([])
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Job Pick List Successfully Created'
                })
              )
            }
          },
          onError(err) {
            console.log('err>>response>>submit', err)
          }
        }
      )
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }, [dispatch, mutation, refetch, selectedJobOrderIds])

  const onClickJobOrderAction = useCallback(
    (row: IListJobOrder, action: string, event?: any) => {
      if (action !== 'check') {
        router.push(`/wms/job-order/${action}/${row.jobOrderId}`)
        return
      }

      if (event.target.checked) {
        setSelectedJobOrderIds(prev => [...prev, event.target.value])
      } else {
        setSelectedJobOrderIds(prev => prev.filter(id => id !== event.target.value))
      }
    },
    [router]
  )

  /* Render Functions */
  const RenderMain = useMemo(() => {
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader
            title='Job Order'
            {...(ability?.can('MANAGE', router.pathname)
              ? {
                  action: (
                    <Button
                      color='primary'
                      onClick={() => {
                        router.push('/wms/job-order/add')
                      }}
                      variant='contained'
                    >
                      Add New
                    </Button>
                  )
                }
              : {})}
          />
          {ability?.can('MANAGE', router.pathname) ? (
            <Box sx={{ p: 5 }}>
              <Typography display='inline'>{selectedJobOrderIds.length} row(s) on this page are selected</Typography>
              <LoadingButton
                variant='contained'
                sx={{ ml: 5 }}
                loading={mutation.isLoading}
                disabled={!selectedJobOrderIds.length}
                onClick={handleCreateJobPickList}
              >
                Generate Picklist
              </LoadingButton>
            </Box>
          ) : null}
          <CardContent>
            <MaterialReactTable
              columns={columns(
                onClickJobOrderAction,
                mutation.isLoading,
                selectedJobOrderIds,
                pagination.pageIndex,
                pagination.pageSize,
                Boolean(ability?.can('MANAGE', router.pathname))
              )}
              data={data?.data ?? []}
              rowNumberMode='static'
              initialState={{ showColumnFilters: true, density: 'compact' }}
              manualFiltering
              manualPagination
              manualSorting
              enablePinning
              enableHiding={false}
              enableDensityToggle={false}
              enableFullScreenToggle={false}
              enableGlobalFilter={false}
              enableSorting={false}
              enableColumnActions={false}
              enableStickyHeader
              enableStickyFooter
              renderTopToolbarCustomActions={() => (
                <Tooltip arrow title='Refresh Data'>
                  <IconButton onClick={() => refetch()}>
                    <Refresh />
                  </IconButton>
                </Tooltip>
              )}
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
              onColumnFiltersChange={property => {
                setColumnFilters(property)
                setPagination(prev => ({ ...prev, pageIndex: 0 }))
              }}
              onPaginationChange={property => {
                setPagination(property)
                setSelectedJobOrderIds([])
              }}
              onSortingChange={setSorting}
              positionToolbarAlertBanner='bottom'
              rowCount={data?.total ?? 0}
              state={{
                isLoading,
                pagination,
                showAlertBanner: isError,
                showProgressBars: isFetching,
                sorting
              }}
              muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
              getRowId={row => row.jobOrderId}
            />
          </CardContent>
        </Card>
      </Stack>
    )
  }, [
    refetch,
    ability,
    mutation.isLoading,
    handleCreateJobPickList,
    data?.data,
    data?.total,
    isError,
    isFetching,
    isLoading,
    onClickJobOrderAction,
    pagination,
    sorting,
    router,
    selectedJobOrderIds
  ])

  return RenderMain
}

export default MainPage
