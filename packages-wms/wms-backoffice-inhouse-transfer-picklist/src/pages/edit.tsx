/* React Imoprts */
import React, { useEffect, useState, useCallback } from 'react'

/* MUI Imports */
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Grid,
  TextField,
  Typography,
  Stack,
  Breadcrumbs,
  InputAdornment,
  IconButton
} from '@mui/material'
import { NavigateNext, SearchOutlined, Close } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import Link from 'next/link'
import dayjs from 'dayjs'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import MaterialReactTable from 'material-react-table'

/* Custom Imports */
import {
  useGetDetailInHouseTransferPickList,
  useGetProductList,
  useCloseTransferPicklist,
  useGetInventoryWarehouse,
  useProductPickUp,
  useStartPickList,
  useEndPickList
} from 'src/hooks'
import { renderStatus, formatSentence } from 'src/utils'
import { ModalPickUp, ModalConfirmation } from 'src/components'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import columnsDetail from './columnsDetail'

/* Types Imports */

import { IListProduct } from 'src/types'
const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/inhouse-transfer-picklist'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      In House Transfer
    </Typography>
  </Link>,
  <Link passHref href='/wms/inhouse-transfer-picklist'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      In House Transfer Picklist
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Process In House Transfer Picklist
  </Typography>
]

type IProps = {
  transferInhouseRequestId: string
}

type IFormDetail = {
  additionalInfo: string
}

const EditInhouseTransferPickList: React.FC<IProps> = props => {
  const { transferInhouseRequestId } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /* States */
  const [isModalPickUpOpen, setIsModalPickUpOpen] = useState(false)
  const [uniqueCode, setUniqueCode] = useState('')
  const [selectedRow, setSelectedRow] = useState<IListProduct | null>(null)
  const [inventoryWarehouse, setInventoryWarehouse] = useState<any>(null)
  const [isModalConfirmation, setModalConfirmation] = useState<boolean>(false)
  const [searchItems, setSearchItems] = useState<string>('')

  const { watch, setValue } = useForm<IFormDetail>({
    defaultValues: {
      additionalInfo: ''
    }
  })

  /* Queries */
  const dataDetailInHouseTransferPickList = useGetDetailInHouseTransferPickList({ transferInhouseRequestId })
  const {
    data: detailInHouseTransferPickList,
    refetch: refetchDetailInHouseTransferPickList,
    isSuccess: isSuccessGetDetail
  } = dataDetailInHouseTransferPickList

  const dataProductList = useGetProductList({
    transferInhouseRequestId,
    pickListId: detailInHouseTransferPickList?.data.transferInhousePickListId as string
  })
  const { data: productList, refetch: refetchProductList, isError, isFetching } = dataProductList

  const dataInventoryWarehouseResponse = useGetInventoryWarehouse({
    uniqueCode,
    warehouseId: dataDetailInHouseTransferPickList.data?.data.warehouseLocationFromId as number
  })
  const {
    data: inventoryWarehouseResponse,
    isFetching: isInventoryWarehouseFetching,
    isSuccess: isInventoryWarehouseFetchingSuccess
  } = dataInventoryWarehouseResponse

  /* Mutations */
  const mutationClose = useCloseTransferPicklist()
  const { mutate: startMutation, isLoading: isLoadingStart } = useStartPickList({ transferInhouseRequestId })
  const { mutate: endMutation, isLoading: isLoadingEnd } = useEndPickList({
    transferInhousePickListId: detailInHouseTransferPickList?.data.transferInhousePickListId as string
  })
  const { mutate: pickUpMutation, isLoading: isLoadingPickup } = useProductPickUp({
    transferInhousePickListId: detailInHouseTransferPickList?.data.transferInhousePickListId as string
  })

  /* Functions */
  const toggleModalPickUp = useCallback(() => setIsModalPickUpOpen(prev => !prev), [])

  const toggleModalConfirmation = useCallback(() => {
    setModalConfirmation(!isModalConfirmation)
  }, [isModalConfirmation, setModalConfirmation])

  const onProductPickUp = (qtyPick: number) => {
    const payload = {
      productInventoryId: inventoryWarehouse?.productInventoryId as string,
      qtyPick: qtyPick.toString()
    }
    pickUpMutation(
      {
        ...payload
      },
      {
        onSuccess(data) {
          if (data) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: `Success Pick Up Product`
              })
            )
            setIsModalPickUpOpen(prev => !prev)
            refetchDetailInHouseTransferPickList()
            refetchProductList()
          }
        },
        onError(err) {
          console.log('err>>response>>submit', err)
        }
      }
    )
  }

  const onClosePicklist = useCallback(() => {
    try {
      mutationClose.mutate(
        { transferInhouseRequestId },
        {
          onSuccess(data) {
            if (data) {
              toggleModalConfirmation()
              router.push('/wms/inhouse-transfer-picklist')
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Close Picklist'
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
      console.log('err >> ', error)
    }
  }, [dispatch, mutationClose, router, toggleModalConfirmation, transferInhouseRequestId])

  const onClickAdd = useCallback(
    (row: IListProduct) => {
      setSelectedRow(row)
      toggleModalPickUp()
    },
    [toggleModalPickUp]
  )

  /* Side Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (isInventoryWarehouseFetchingSuccess) {
      const isProductExpired =
        inventoryWarehouseResponse.data.expiredDate &&
        dayjs(inventoryWarehouseResponse.data.expiredDate).isBefore(dayjs().startOf('day'))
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
  }, [dispatch, selectedRow, isInventoryWarehouseFetchingSuccess, inventoryWarehouseResponse])

  useEffect(() => {
    if (isSuccessGetDetail) {
      setValue('additionalInfo', detailInHouseTransferPickList.data.additionalInfo || '')
    }
  }, [detailInHouseTransferPickList, isSuccessGetDetail, setValue])

  const isPickListStarted = Boolean(detailInHouseTransferPickList?.data.transferInhousePickListId)
  const isPickListClosed = Boolean(detailInHouseTransferPickList?.data.status === 'CLOSED')
  const isPicklistCompleted = Boolean(detailInHouseTransferPickList?.data.status === 'COMPLETED')

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Process In House Transfer Pick List'
          action={
            <LoadingButton
              color={isPickListStarted ? 'error' : 'success'}
              variant='contained'
              loading={isLoadingEnd || isLoadingStart}
              disabled={isPickListClosed || isPicklistCompleted}
              onClick={() => {
                const targetMutation = isPickListStarted ? endMutation : startMutation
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
                      refetchDetailInHouseTransferPickList()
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
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>IH Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailInHouseTransferPickList?.data.transferInhouseCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Origin</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {detailInHouseTransferPickList
                    ? formatSentence(detailInHouseTransferPickList.data.warehouseLocationFromName)
                    : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Transfer Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {detailInHouseTransferPickList
                    ? dayjs(detailInHouseTransferPickList.data.transferDate).format('DD MMM YYYY')
                    : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Warehouse</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailInHouseTransferPickList?.data.masterWarehouseCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Destination</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {detailInHouseTransferPickList
                    ? formatSentence(detailInHouseTransferPickList.data.warehouseLocationToName)
                    : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Status</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                {detailInHouseTransferPickList ? (
                  renderStatus(detailInHouseTransferPickList.data.status)
                ) : (
                  <Typography>-</Typography>
                )}
              </Box>
            </Grid>
          </Grid>
          <TextField label='Additional Info' value={watch('additionalInfo')} fullWidth disabled />
          <Typography sx={{ fontSize: 'small', textAlign: 'right', mt: 1, mr: 4, mb: 5 }}>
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
              <Button
                variant='outlined'
                disabled={isPickListStarted || isPicklistCompleted}
                onClick={() => setModalConfirmation(true)}
              >
                Close
              </Button>
            </Grid>
          </Grid>
        </CardContent>
        <ModalPickUp
          open={isModalPickUpOpen}
          onClose={toggleModalPickUp}
          onInventorySearch={(uniqueCode: string) => setUniqueCode(uniqueCode)}
          onPickUp={onProductPickUp}
          onExited={() => {
            setUniqueCode('')
            setSelectedRow(null)
            setInventoryWarehouse(null)
          }}
          selectedRow={selectedRow}
          inventory={inventoryWarehouse}
          isInventoryFetching={isInventoryWarehouseFetching}
          isLoading={isLoadingPickup}
        />
        <ModalConfirmation openModal={isModalConfirmation} closed={onClosePicklist} toggle={toggleModalConfirmation} />
      </Card>
    </Stack>
  )
}

export default EditInhouseTransferPickList
