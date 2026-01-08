/* React Imoprts */
import React, { FC, useEffect, useState, useCallback } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  Typography,
  Breadcrumbs,
  Stack,
  CardContent,
  Grid,
  Box,
  TextField,
  Button,
  Divider,
  Chip,
  IconButton,
  InputAdornment
} from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { NavigateNext, SearchOutlined, Close } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import dayjs from 'dayjs'
import MaterialReactTable from 'material-react-table'

/* Custom Package Imports */
import {
  useGetDetailSalesOrder,
  useGetProductList,
  useStartPickList,
  useEndPickList,
  useGetInventoryWarehouse,
  useProductPickUp,
  usePutCloseSalesPicklist
} from 'src/hooks'
import { ModalPickUp, ModalConfirmation } from 'src/components'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import columnsDetail from './columnsDetail'

/* Types Imports */
import { IProductList, IProductListInventory } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/sales-order-picklist'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Sales
    </Typography>
  </Link>,
  <Link passHref href='/wms/sales-order-picklist'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Sales Order Picklist
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Process Sales Order Picklist
  </Typography>
]

interface IProps {
  salesOrderId: string
}

type IFormDetail = {
  additionalInfo: string
  productList: IProductList[]
}

const ProcessSalesOrderPicklist: FC<IProps> = props => {
  const { salesOrderId } = props
  const router = useRouter()
  const dispatch = useAppDispatch()

  // State
  const [isModalPickUpOpen, setIsModalPickUpOpen] = useState(false)
  const [isModalConfirmation, setModalConfirmation] = useState<boolean>(false)
  const [uniqueCode, setUniqueCode] = useState('')
  const [selectedRow, setSelectedRow] = useState<IProductList | null>(null)
  const [inventoryWarehouse, setInventoryWarehouse] = useState<IProductListInventory | null>(null)
  const [selectedProductInventoryIds, setSelectedProductInventoryIds] = useState<string[]>([])
  const [isSubmitPickup, setIsSubmitPickup] = useState<boolean>(false)
  const [searchItems, setSearchItems] = useState<string>('')

  // Queries
  const dataDetailSalesPicklist = useGetDetailSalesOrder({ salesOrderId })
  const {
    data: detailSalesPicklistData,
    isSuccess: isSuccessGetDetail,
    refetch: refetchDetail
  } = dataDetailSalesPicklist

  const dataProductList = useGetProductList({
    salesOrderId,
    pickListId: isSuccessGetDetail ? (detailSalesPicklistData?.data.salesOrderPickListUserId as string) : null
  })
  const {
    data: productList,
    isSuccess: isProductListFetchingSuccess,
    refetch: refetchProductList,
    isError,
    isFetching
  } = dataProductList
  const dataInventoryWarehouseResponse = useGetInventoryWarehouse({
    uniqueCode,
    pickListId: isSuccessGetDetail ? (detailSalesPicklistData?.data.salesOrderPickListUserId as string) : null
  })
  const {
    data: inventoryWarehouseResponse,
    isFetching: isInventoryWarehouseFetching,
    isSuccess: isInventoryWarehouseFetchingSuccess
  } = dataInventoryWarehouseResponse

  // Mutations
  const { mutate: mutationPickup, isLoading: isLoadingPickup } = useProductPickUp({
    salesOrderPickListUserId: detailSalesPicklistData?.data.salesOrderPickListUserId as string
  })
  const { mutate: mutationStart, isLoading: isLoadingStart } = useStartPickList({ salesOrderId })
  const { mutate: mutationEnd, isLoading: isLoadingEnd } = useEndPickList({
    salesOrderId,
    salesOrderPickListUserId: detailSalesPicklistData?.data.salesOrderPickListUserId as string
  })

  const { mutate: mutationClose, isLoading: isLoadingClose } = usePutCloseSalesPicklist({ salesOrderId })

  // UseForm
  const { watch, setValue } = useForm<IFormDetail>({
    defaultValues: {
      additionalInfo: ''
    }
  })

  // Side Effect
  useEffect(() => {
    if (isInventoryWarehouseFetchingSuccess) {
      const isProductExpired =
        inventoryWarehouseResponse?.data?.expiredDate &&
        dayjs(inventoryWarehouseResponse?.data?.expiredDate).isBefore(
          dayjs(detailSalesPicklistData?.data.deliveryDate)
            .add(4, 'days')
            .startOf('day')
        )

      if (inventoryWarehouseResponse.data.masterProductName !== selectedRow?.productName) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Product must be the same as selected'
          })
        )
        return
      } else if (isProductExpired) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Product has been expired'
          })
        )
        return
      }

      setInventoryWarehouse(inventoryWarehouseResponse.data)
    }
  }, [
    dispatch,
    selectedRow,
    isInventoryWarehouseFetchingSuccess,
    inventoryWarehouseResponse,
    detailSalesPicklistData?.data.deliveryDate
  ])

  useEffect(() => {
    if (isSuccessGetDetail) {
      setValue('additionalInfo', detailSalesPicklistData.data.additionalInfo || '')
    }
  }, [detailSalesPicklistData?.data.additionalInfo, isSuccessGetDetail, setValue])

  useEffect(() => {
    if (isProductListFetchingSuccess) {
      const idProduct = productList.data.map(el => el.productInventoryId)
      setValue('productList', productList.data)
      setSelectedProductInventoryIds(idProduct)
    }
  }, [isProductListFetchingSuccess, productList, setValue])

  // Functions
  const toggleModalPickUp = useCallback(() => {
    setIsModalPickUpOpen(prev => !prev)
    setIsSubmitPickup(false)
  }, [])

  const onClickAdd = useCallback(
    (row: IProductList) => {
      setSelectedRow(row)
      toggleModalPickUp()
    },
    [toggleModalPickUp]
  )

  const toggleModalConfirmation = useCallback(() => {
    setModalConfirmation(!isModalConfirmation)
  }, [isModalConfirmation, setModalConfirmation])

  const onProductPickUp = (qtyPick: number) => {
    mutationPickup(
      {
        productInventoryId: inventoryWarehouse?.productInventoryId as string,
        qty: qtyPick
      },
      {
        onSuccess(data: any) {
          if (data) {
            setIsSubmitPickup(true)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: `Success Pick Up Product`
              })
            )
            setUniqueCode('')
            setIsModalPickUpOpen(prev => !prev)
            refetchDetail()
            refetchProductList()
          }
        },
        onError(err: any) {
          console.log('err>>response>>submit', err)
        }
      }
    )
  }

  const onClosePicklist = () => {
    mutationClose(undefined, {
      onSuccess(data) {
        if (data) {
          router.push('/wms/sales-order-picklist')
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Success Close Picklist'
            })
          )
        }
        toggleModalConfirmation()
        refetchDetail()
      },
      onError(err) {
        console.log('err>>response>>submit', err)
      }
    })
  }

  const isPickListStarted = Boolean(detailSalesPicklistData?.data.salesOrderPickListUserId)
  const isPickListClosed = Boolean(detailSalesPicklistData?.data.status === 'CLOSED')
  const isPicklistCompleted = Boolean(detailSalesPicklistData?.data.status === 'COMPLETED')

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Process Sales Order Picklist'
          action={
            <LoadingButton
              color={isPickListStarted ? 'error' : 'success'}
              variant='contained'
              loading={isLoadingEnd || isLoadingStart}
              disabled={isPickListClosed || isPicklistCompleted}
              onClick={() => {
                const targetMutation = isPickListStarted ? mutationEnd : mutationStart
                const successMessage = isPickListStarted ? 'Success End Pick List' : 'Success Start Pick List'

                targetMutation(undefined, {
                  onSuccess: data => {
                    if (data) {
                      dispatch(
                        Utils.utilActions.UtilsShowAlert({
                          type: 'success',
                          msg: successMessage
                        })
                      )
                      refetchDetail()
                      refetchProductList()
                    }
                  }
                })
              }}
            >
              {isPickListStarted ? 'End' : 'Start'}
            </LoadingButton>
          }
        />
        <CardContent>
          <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: 2, mb: 8 }}>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>SO Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailSalesPicklistData?.data.salesOrderNumber || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Cust Name</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailSalesPicklistData?.data.customerName || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Po Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailSalesPicklistData?.data.purchaseOrderNumber || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Cust Code</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailSalesPicklistData?.data.customerCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Sales Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {isSuccessGetDetail ? dayjs(detailSalesPicklistData?.data.salesDate).format('DD MMM YYYY') : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Warehouse</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailSalesPicklistData?.data.masterWarehouseName || ''}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Status</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                {isSuccessGetDetail ? (
                  <Chip label={detailSalesPicklistData?.data.status} color='primary' />
                ) : (
                  <Typography>{'-'}</Typography>
                )}
              </Box>
            </Grid>
          </Grid>
          <TextField label='Additional Info' value={watch('additionalInfo') || ''} fullWidth disabled />
          <Typography sx={{ fontSize: 'small', textAlign: 'right', mt: 1, mr: 4 }}>
            {watch('additionalInfo').length} / 120
          </Typography>
          <Grid container spacing={4} direction='row' justifyContent={'space-between'} alignItems='center'>
            <Grid item xs={12} md={8}>
              <Typography variant='h6'>Order Details</Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                placeholder='Search Item'
                onChange={e => {
                  setSearchItems(e.target.value)
                }}
                fullWidth
                value={searchItems}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <SearchOutlined />
                    </InputAdornment>
                  ),
                  endAdornment: searchItems ? (
                    <IconButton
                      onClick={() => {
                        setSearchItems('')
                      }}
                    >
                      <Close />
                    </IconButton>
                  ) : undefined
                }}
              />
            </Grid>
          </Grid>
          <MaterialReactTable
            columns={columnsDetail(onClickAdd, isPickListStarted, isPicklistCompleted)}
            data={
              productList?.data.filter(
                el =>
                  el.productName.toLocaleLowerCase().includes(searchItems.toLocaleLowerCase()) ||
                  el.productCode.toLocaleLowerCase().includes(searchItems.toLocaleLowerCase())
              ) ?? []
            }
            rowNumberMode='static'
            manualFiltering
            enablePagination={false}
            enableTopToolbar={false}
            enableSorting={false}
            enableColumnActions={false}
            enableBottomToolbar={false}
            manualSorting
            enableStickyHeader
            enableStickyFooter
            muiTableBodyRowProps={({ row }) => {
              const hasProductInventoryId = !!row.original.productInventoryId

              return {
                sx: {
                  backgroundColor: hasProductInventoryId ? '#FFFFFF' : '#FFDD83',
                  cursor: 'pointer',
                  ...(hasProductInventoryId
                    ? {}
                    : {
                        '&:hover td': {
                          backgroundColor: '#f8d47a'
                        }
                      })
                }
              }
            }}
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
              isLoading: isFetching,
              showAlertBanner: isError,
              showProgressBars: isFetching
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px', my: 5 } }}
          />
          <Grid display='flex' justifyContent='flex-end' gap={3}>
            <Grid item>
              <Button variant='outlined' onClick={() => router.push('/wms/sales-order-picklist')}>
                Back
              </Button>
            </Grid>
            <Divider orientation='vertical' variant='middle' flexItem />
            <Grid item>
              <Button
                variant='outlined'
                disabled={isPickListStarted || isPickListClosed || isPicklistCompleted}
                onClick={() => setModalConfirmation(true)}
              >
                Close
              </Button>
            </Grid>
          </Grid>
        </CardContent>
        <ModalPickUp
          productListRes={productList?.data || []}
          selectedProductInventoryIds={selectedProductInventoryIds}
          open={isModalPickUpOpen}
          onClose={toggleModalPickUp}
          onInventorySearch={(uniqueCode: string) => setUniqueCode(uniqueCode)}
          onPickUp={onProductPickUp}
          onExited={() => {
            setUniqueCode('')
            setSelectedRow(null)
            setInventoryWarehouse(null)
          }}
          isDoneSubmit={isSubmitPickup}
          isLoading={isLoadingPickup}
          selectedRow={selectedRow}
          inventory={inventoryWarehouse}
          isInventoryFetching={isInventoryWarehouseFetching}
        />
        <ModalConfirmation
          openModal={isModalConfirmation}
          closed={onClosePicklist}
          toggle={toggleModalConfirmation}
          isLoading={isLoadingClose}
        />
      </Card>
    </Stack>
  )
}

export default ProcessSalesOrderPicklist
