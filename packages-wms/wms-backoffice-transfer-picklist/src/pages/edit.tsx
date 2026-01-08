/* React Imports */
import React, { useEffect, useState, useCallback, useMemo, useContext } from 'react'

/* MUI Imports */
import {
  Card,
  CardActions,
  CardContent,
  Grid,
  Typography,
  Button,
  Chip,
  Breadcrumbs,
  Stack,
  Box,
  TextField,
  InputAdornment,
  IconButton
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, SearchOutlined, Close } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import Link from 'next/link'
import dayjs from 'dayjs'
import columnsEdit from './columnsEdit'
import MaterialReactTable from 'material-react-table'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { formatSentence } from 'src/utils'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useFieldArray, useForm } from 'react-hook-form'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { actions as TransferPicklistActions } from 'src/store/Reducer'
import { ModalNotes, ModalPickup, ModalConfirmation } from 'src/components'
import {
  useGetDetailTransferPicklist,
  useGetProductList,
  useWithdraw,
  useAuthorizeTransferReq,
  useStartPicklist,
  useEndPicklist,
  useCloseTransferPicklist,
  usePickupProduct
} from 'src/hooks'

/* Type Imports */
import type { IDataDetail, IPropsWithdrawNotes, IParamsPickup, IProductList } from 'src/types'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/transfer-picklist' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Stock Out</Typography>
  </Link>,
  <Link key='3' href='/wms/transfer-picklist' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Transfer Picklist</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Process Transfer Picklist
  </Typography>
]

type IProps = {
  transferRequestId: string
}

const EditTransferPicklist: React.FC<IProps> = props => {
  const { transferRequestId } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const acls = useAppSelector(store => store?.auth?.userData?.acls)
  const { control, setValue, getValues, watch } = useForm<IDataDetail>({
    defaultValues: {
      productList: [
        {
          productId: 0,
          masterProductId: 0,
          productCode: '',
          productInventoryId: '',
          productName: '',
          qtyAvailable: 0,
          qtyPick: 0,
          qtyPicked: 0,
          qtyRequest: 0,
          unitOfMeasure: ''
        }
      ]
    }
  })

  const { fields = [], replace } = useFieldArray({ control, name: 'productList' })

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [isModalPickup, setModalPickup] = useState<boolean>(false)
  const [openModalWithdraw, setOpenModalWithdraw] = useState<boolean>(false)
  const [isModalConfirmation, setModalConfirmation] = useState<boolean>(false)
  const [isSubmitPickup, setIsSubmitPickup] = useState<boolean>(false)
  const [searchItems, setSearchItems] = useState<string>('')

  /* Mutations */
  const mutationWithdraw = useWithdraw({ transferRequestId })
  const { mutate: mutationAuthorize, isLoading: loadingAuthorized } = useAuthorizeTransferReq()
  const mutationStart = useStartPicklist()
  const mutationEnd = useEndPicklist()
  const mutationClose = useCloseTransferPicklist()
  const { mutate: mutationPickup, isLoading: isLoadingPickup } = usePickupProduct({
    transferPickListId: watch('transferPickListId')
  })

  /* Queries */
  const detailDataTransferReq = useGetDetailTransferPicklist({ transferRequestId })
  const { data: dataDetail, isSuccess: isSuccessTransferReq, refetch: refetchDetailData } = detailDataTransferReq

  const productListTransferReq = useGetProductList({
    transferRequestId,
    picklistId: dataDetail?.data.data.transferPickListId as string
  })
  const {
    data: dataProductList,
    isLoading: isFetchingProductList,
    isSuccess: isSuccessProductList,
    isError: isFetchingProductListError,
    refetch: refetchProductList
  } = productListTransferReq

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch, ability, router])

  useEffect(() => {
    if (isSuccessTransferReq) {
      const res = dataDetail?.data?.data
      setValue('originMasterWarehouse', res.originMasterWarehouse)
      setValue('destinationMasterWarehouse', res.destinationMasterWarehouse)
      setValue('transferRequestStatus', res.transferRequestStatus)
      setValue('deliveryDate', res.deliveryDate)
      setValue('transferRequestCode', res.transferRequestCode)
      setValue('pickListDate', res.pickListDate)
      setValue('transferPickListId', res.transferPickListId)
      setValue('notes', res.notes)
      setValue('transferPickListId', res.transferPickListId)
    }
  }, [dataDetail, isSuccessTransferReq, setValue])

  useEffect(() => {
    if (isSuccessProductList) {
      const res = dataProductList?.data?.data.productList.map(product => ({
        ...product,
        isSelected: false
      }))
      replace(res)
    }
  }, [replace, dataProductList?.data.data, isSuccessProductList])

  /* Variables */
  const canApprove = useMemo(() => acls?.includes('WMS_TRANSFER_APPROVAL_MANAGE'), [acls])
  const status = useMemo(() => dataDetail?.data.data.transferRequestStatus || '', [dataDetail])
  const hasTransferPickListId = useMemo(() => !!dataDetail?.data.data.transferPickListId, [dataDetail])
  const isCloseButtonDisabled = useMemo(
    () => ['CLOSED', 'COMPLETED'].includes(status) || (status === 'IN_PROGRESS' && hasTransferPickListId),
    [status, hasTransferPickListId]
  )
  const totalSelectedRow = fields.reduce((total, field) => {
    if (!field.isSelected) return total

    return total + 1
  }, 0)

  /* Functions */
  const onCheckboxChange = useCallback(
    (params: { data: IProductList; checked: boolean }) => {
      const { data, checked } = params

      replace(
        getValues('productList').reduce((total, product) => {
          if (product.transferRequestProductId !== data.transferRequestProductId) {
            return [...total, product]
          }

          return [
            ...total,
            {
              ...product,
              isSelected: checked
            }
          ]
        }, [] as IProductList[])
      )
    },
    [replace, getValues]
  )

  const toggleModalWithdraw = useCallback(() => {
    setOpenModalWithdraw(!openModalWithdraw)
  }, [openModalWithdraw])

  const toggleModalPickup = useCallback(() => {
    setModalPickup(!isModalPickup)
  }, [isModalPickup])

  const toggleModalConfirmation = useCallback(() => {
    setModalConfirmation(!isModalConfirmation)
  }, [isModalConfirmation, setModalConfirmation])

  const onSubmitWithdraw = useCallback(
    (val: IPropsWithdrawNotes) => {
      try {
        mutationWithdraw.mutate(
          {
            notes: val.notes,
            productList: getValues('productList').reduce(
              (total, product) => {
                const { transferRequestProductId, isSelected } = product
                if (!isSelected) return total

                return [...total, { transferRequestProductId }]
              },
              [] as Array<{ transferRequestProductId: string }>
            )
          },
          {
            onSuccess(data) {
              if (data) {
                toggleModalWithdraw()
                router.push('/wms/transfer-picklist')
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Withdraw'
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
    },
    [getValues, mutationWithdraw, toggleModalWithdraw, router, dispatch]
  )

  const onPickupProduct = (val: IParamsPickup) => {
    try {
      mutationPickup(
        {
          ...val
        },
        {
          onSuccess(data) {
            if (data) {
              setIsSubmitPickup(false)
              toggleModalPickup()
              refetchDetailData()
              refetchProductList()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Pick Up Product'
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
  }

  const onSubmitAuthorize = useCallback(() => {
    try {
      mutationAuthorize(
        { transferRequestId },
        {
          onSuccess(data) {
            if (data) {
              refetchDetailData()
              refetchProductList()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Authorize'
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
  }, [dispatch, mutationAuthorize, refetchDetailData, refetchProductList, transferRequestId])

  const onStartPicklist = useCallback(() => {
    try {
      mutationStart.mutate(
        { transferRequestId },
        {
          onSuccess(data) {
            if (data) {
              refetchDetailData()
              refetchProductList()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Start Picklist'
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
  }, [dispatch, mutationStart, refetchDetailData, refetchProductList, transferRequestId])

  const onEndPicklist = useCallback(() => {
    const payload = {
      transferRequestId,
      transferPicklistId: watch('transferPickListId')
    }
    try {
      mutationEnd.mutate(
        { ...payload },
        {
          onSuccess(data) {
            if (data) {
              refetchDetailData()
              refetchProductList()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success End Picklist'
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
  }, [dispatch, mutationEnd, refetchDetailData, refetchProductList, transferRequestId, watch])

  const onClosePicklist = useCallback(() => {
    try {
      mutationClose.mutate(
        { transferRequestId },
        {
          onSuccess(data) {
            if (data) {
              toggleModalConfirmation()
              router.push('/wms/transfer-picklist')
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Close Picklist'
                })
              )
            }
          }
        }
      )
    } catch (error) {
      console.log('err >> ', error)
    }
  }, [dispatch, mutationClose, router, toggleModalConfirmation, transferRequestId])

  if (!isSuccessTransferReq || !isSuccessProductList) return null

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardContent>
          <Grid display='flex' justifyContent='space-between' gap={3} mb={7}>
            <Grid item>
              <Typography variant='h6'>{'Process Transfer Picklist'}</Typography>
            </Grid>
            <Grid item>
              {status === 'NEW' ? (
                <LoadingButton
                  variant='outlined'
                  loading={isNavigatingBack}
                  onClick={() => {
                    router.back()
                    setIsNavigatingBack(true)
                  }}
                >
                  Back
                </LoadingButton>
              ) : null}
              {!['NEW', 'WITHDRAW', 'CLOSED'].includes(status) && !hasTransferPickListId && (
                <Button variant='contained' color='success' onClick={onStartPicklist} disabled={status === 'COMPLETED'}>
                  Start
                </Button>
              )}
              {status === 'IN_PROGRESS' && hasTransferPickListId ? (
                <Button variant='contained' color='error' onClick={onEndPicklist}>
                  End
                </Button>
              ) : null}
            </Grid>
          </Grid>
          <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: 2, mb: 4 }}>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>TR Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{watch('transferRequestCode') || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Origin</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{watch('originMasterWarehouse.masterWarehouseName') || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Status</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                {watch('transferRequestStatus') ? (
                  <Chip size='small' label={formatSentence(watch('transferRequestStatus'))} color={'primary'} />
                ) : (
                  <Typography>-</Typography>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Picklist Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{dayjs(watch('pickListDate')).format('DD MMM YYYY') || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Destination</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{watch('destinationMasterWarehouse.masterWarehouseName') || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Delivery Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{dayjs(watch('deliveryDate')).format('DD MMM YYYY') || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Remarks</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{watch('notes') || '-'}</Typography>
              </Box>
            </Grid>
          </Grid>
          <Grid container spacing={4}>
            <Grid item xs={12}>
              <Typography variant='h6'>Order Details</Typography>
            </Grid>
            <Grid
              container
              spacing={4}
              direction='row'
              justifyContent={canApprove ? 'space-between' : 'flex-end'}
              alignItems='center'
            >
              {canApprove ? (
                <>
                  <Grid item xs={12} md='auto' sx={{ ml: 5 }}>
                    <Box display='flex' sx={{ gap: 2, alignContent: 'center' }}>
                      <Typography
                        sx={{ alignSelf: 'center' }}
                      >{`${totalSelectedRow} row(s) on this page are selected`}</Typography>
                      <Button
                        variant='contained'
                        disabled={totalSelectedRow < 1 || mutationWithdraw.isSuccess || status !== 'NEW'}
                        onClick={() => setOpenModalWithdraw(true)}
                      >
                        Withdraw
                      </Button>
                    </Box>
                  </Grid>
                  <Grid xs={12} item md='auto'>
                    <TextField
                      placeholder='Search Item'
                      onChange={e => {
                        setSearchItems(e.target.value)
                      }}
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
                </>
              ) : (
                <Grid xs={12} item md='auto'>
                  <TextField
                    placeholder='Search Item'
                    onChange={e => {
                      setSearchItems(e.target.value)
                    }}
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
              )}
            </Grid>
            <Grid item xs={12}>
              <MaterialReactTable
                columns={columnsEdit({
                  isAddItemButtonDisabled: !hasTransferPickListId,
                  onAddItemButtonClick: product => {
                    dispatch(
                      TransferPicklistActions.getSelectedProduct({
                        ...product,
                        deliveryDate: dataDetail?.data.data.deliveryDate
                      })
                    )
                    setModalPickup(true)
                  },
                  isCheckboxDisabled: mutationWithdraw.isSuccess || status !== 'NEW',
                  onCheckboxChange
                })}
                data={fields.filter(
                  el =>
                    el.productName.toLocaleLowerCase().includes(searchItems.toLocaleLowerCase()) ||
                    el.productCode.toLocaleLowerCase().includes(searchItems.toLocaleLowerCase())
                )}
                autoResetPageIndex={false}
                getRowId={originalRow => originalRow.id}
                initialState={{ density: 'compact' }}
                enableFilters={false}
                enableColumnActions={false}
                enableTopToolbar={false}
                enableSorting={false}
                enableStickyHeader
                enableStickyFooter
                muiTableBodyCellProps={({ row }) => {
                  const { isWithdraw } = row.original
                  return {
                    sx: {
                      color: isWithdraw ? 'red' : undefined
                    }
                  }
                }}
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
                  isFetchingProductListError
                    ? {
                        color: 'error',
                        children: 'Error loading data'
                      }
                    : undefined
                }
                positionToolbarAlertBanner='bottom'
                state={{
                  columnVisibility: {
                    Action: canApprove
                  },
                  isLoading: isFetchingProductList,
                  showAlertBanner: isFetchingProductListError,
                  showProgressBars: isFetchingProductList
                }}
                muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
              />
            </Grid>
          </Grid>
        </CardContent>
        <CardActions sx={{ justifyContent: 'flex-end' }}>
          {canApprove && status === 'NEW' ? (
            <LoadingButton loading={loadingAuthorized} variant='contained' onClick={() => onSubmitAuthorize()}>
              Authorized
            </LoadingButton>
          ) : null}
          {canApprove && status !== 'NEW' ? (
            <Button variant='outlined' onClick={() => setModalConfirmation(true)} disabled={isCloseButtonDisabled}>
              Close
            </Button>
          ) : null}
        </CardActions>
        <ModalNotes
          setFormData={(val: IPropsWithdrawNotes) => onSubmitWithdraw(val)}
          openModal={openModalWithdraw}
          toggle={toggleModalWithdraw}
        />
        <ModalPickup
          openModal={isModalPickup}
          toggle={toggleModalPickup}
          onPickup={(val: IParamsPickup) => onPickupProduct(val)}
          transferPickListId={watch('transferPickListId')}
          warehouseId={dataDetail.data.data.originWarehouseId}
          isLoading={isLoadingPickup}
          isSubmit={isSubmitPickup}
        />
        <ModalConfirmation openModal={isModalConfirmation} closed={onClosePicklist} toggle={toggleModalConfirmation} />
      </Card>
    </Stack>
  )
}

export default EditTransferPicklist
