import React, { FC, useCallback, useMemo, useState, useEffect, useContext } from 'react'
import { Box, Button, Card, IconButton, Grid, Tooltip, CardHeader, Typography, Breadcrumbs } from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { NavigateNext, Refresh } from '@mui/icons-material'
import { useRouter } from 'next/router'
import ModalDelete from 'src/components/ModalDelete'
import { IPaginationState } from 'src/types'
import { useGetPaymentMethod, useDeletePaymentMethod, useGetOutletByPaymentMethod } from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { columnsPaymentMethod } from './columns'
import ModalOutletCount from 'src/components/ModalOutletCount'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import Link from 'next/link'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/' color='error'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Product
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Payment Method
  </Typography>
]

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()

  const [searchFilter, setSearchFilter] = useState<string>('')
  const [pagination, setPagination] = useState<IPaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<IPaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const getDataListPaymentMethod = useGetPaymentMethod({ pagination, searchFilter })
  const { data: dataListPaymentMethod, isLoading, isError, isFetching, refetch } = getDataListPaymentMethod

  const [dataTable, setDataTable] = useState([])

  const mutationDeletePaymentMethod = useDeletePaymentMethod()
  const [paymentMethodId, setPaymentMethodId] = useState<number>()

  const mutationListOutletByPaymentMethod = useGetOutletByPaymentMethod()
  const [dataListOutlet, setdataListOutlet] = useState<any>()

  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const [openModalOutletCount, setOpenModalOutletCount] = useState<boolean>(false)
  const toggleModalOutletCount = useCallback(() => {
    setOpenModalOutletCount(!openModalOutletCount)
  }, [openModalOutletCount])

  const onDeleteRowPaymentMethodDetail = useCallback(
    (data: any) => {
      if (ability?.can('MANAGE', router.pathname)) {
        setPaymentMethodId(data.paymentMethodId)
        toggleModalDelete()
      }
    },
    [ability, router.pathname, toggleModalDelete]
  )

  useEffect(() => {
    setDataTable(dataListPaymentMethod?.data)
  }, [dataListPaymentMethod?.data])

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const handleChangeSearch = useCallback(
    (value: string) => {
      if (value === '') {
        setPagination(cachePagination)
      } else {
        setPagination({
          pageIndex: 0,
          pageSize: cachePagination.pageSize
        })
      }
      setSearchFilter(value !== undefined ? value : '')
    },
    [cachePagination]
  )

  const onClickPaymentMethod = useCallback(
    (row: any) => {
      ability?.can('MANAGE', router.pathname) && router.push(`/payment-method-v2/detail/${row.paymentMethodId}`)
    },
    [ability, router]
  )

  const getListOutletByPaymentMethod = useCallback(
    (paymentMethodId: number) => {
      try {
        mutationListOutletByPaymentMethod.mutate(
          {
            pageSize: 100,
            pageIndex: 0,
            paymentMethodId: paymentMethodId
          },
          {
            onSuccess(data: any) {
              if (data) {
                if (data) {
                  //set notif success and middleware listen this event
                  setdataListOutlet(data.data)
                }
              }
            },
            onError(err: any) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [mutationListOutletByPaymentMethod]
  )

  const onClikOutletCount = useCallback(
    (data: any) => {
      if (data.paymentMethodId) {
        setPaymentMethodId(data.paymentMethodId)
        getListOutletByPaymentMethod(data.paymentMethodId)
      }
      toggleModalOutletCount()
    },
    [getListOutletByPaymentMethod, toggleModalOutletCount]
  )

  const onDeleteData = useCallback(() => {
    try {
      mutationDeletePaymentMethod.mutate(
        {
          id: paymentMethodId
        },
        {
          onSuccess(data: any) {
            if (data) {
              if (data) {
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Delete Payment Method'
                  })
                )
                refetch()
                toggleModalDelete()
              }
            }
          },
          onError(err: any) {
            console.log('err>>response>>submit', err)
          }
        }
      )
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }, [dispatch, mutationDeletePaymentMethod, paymentMethodId, refetch, toggleModalDelete])

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        {ability?.can('MANAGE', router.pathname) && (
          <Button
            color='primary'
            onClick={() => {
              router.push(`/payment-method-v2/add`)
            }}
            variant='contained'
          >
            Add payment method
          </Button>
        )}
      </Box>
    )
  }, [ability, refetch, router])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <CardHeader title='List Payment Method' />
          <MaterialReactTable
            data={dataTable ?? []}
            columns={
              columnsPaymentMethod(
                onClickPaymentMethod,
                onDeleteRowPaymentMethodDetail,
                onClikOutletCount,
                pagination.pageIndex,
                pagination.pageSize
              ) ?? []
            }
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            enableSorting={false}
            onGlobalFilterChange={handleChangeSearch}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableColumnFilters={false}
            enableHiding={false}
            renderTopToolbarCustomActions={renderToolbar}
            rowCount={dataListPaymentMethod?.totalData ?? 0}
            onPaginationChange={handleChangePagination}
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
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </Card>

        <Grid item xs={12} md={6}>
          <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
        </Grid>

        <Grid item xs={12} md={6}>
          <ModalOutletCount
            openModal={openModalOutletCount}
            toggle={toggleModalOutletCount}
            data={dataListOutlet || []}
          />
        </Grid>
      </>
    )
  }, [
    dataListOutlet,
    dataListPaymentMethod?.totalData,
    dataTable,
    handleChangePagination,
    handleChangeSearch,
    isError,
    isFetching,
    isLoading,
    onClickPaymentMethod,
    onClikOutletCount,
    onDeleteData,
    onDeleteRowPaymentMethodDetail,
    openModalDelete,
    openModalOutletCount,
    pagination,
    renderToolbar,
    toggleModalDelete,
    toggleModalOutletCount
  ])

  return RenderMain
}

export default MainPage
