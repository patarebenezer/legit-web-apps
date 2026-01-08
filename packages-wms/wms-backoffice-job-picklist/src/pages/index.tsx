/* React Imports */
import React, { useContext, useCallback, useEffect, useState } from 'react'

/* MUI Imports */
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Grid,
  Typography,
  Breadcrumbs,
  Stack,
  CardActions,
  InputAdornment,
  IconButton,
  TextField
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, SearchOutlined, Close } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import MaterialReactTable from 'material-react-table'
import Link from 'next/link'
import dayjs from 'dayjs'
import columns from './column'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { renderStatus } from 'src/utils'
import { ModalConfirmation, ModalMultipleJobOrder, ModalPickup } from 'src/components'
import {
  useCloseJobPickList,
  useGetActiveJobPickList,
  useGetDetailJobPickList,
  useGetInventory,
  useProductPickUp,
  useStartEndJobPickList
} from 'src/hooks'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { debounce } from 'lodash'

/* Type Imports */
import type { IListMasterProduct } from 'src/types'

export interface IPropsJoReference {
  jobOrderId: string
  jobOrderCode: string
  isActive: boolean
}

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/job-pick-list' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Production</Typography>
  </Link>,
  <Link key='3' href='/wms/job-pick-list' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Job Picklist</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Process Job Picklist
  </Typography>
]

const MainPage: React.FC = () => {
  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)

  /* States */
  const [isInitialLoad, setIsInitialLoad] = useState(true)
  const [inventory, setInventory] = useState<any>(null)
  const [isModalJo, setModalJo] = useState(false)
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false)
  const [isModalPickupOpen, setIsModalPickupOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<IListMasterProduct | null>(null)
  const [joReferences, setJoReferences] = useState<IPropsJoReference[]>([])
  const [searchItems, setSearchItems] = useState<string>('')

  /* Queries */
  const dataActiveJobPickList = useGetActiveJobPickList()
  const { data: activeJobPickList, refetch: refetchActiveJobPickList } = dataActiveJobPickList

  /* Variables */
  const jobPickListId = activeJobPickList?.data.jobPickListId as string
  const jobPickListUserId = activeJobPickList?.data.jobPickListUserId as string
  const isJobPickListStarted = Boolean(activeJobPickList?.data.jobPickListUserId)
  const canManage = ability?.can('MANAGE', router.pathname)

  /* Mutations */
  const { mutateAsync: getInventory, isLoading: isLoadingGetInventory } = useGetInventory()
  const startOrEndMutation = useStartEndJobPickList({ jobPickListId })
  const pickUpMutation = useProductPickUp()
  const closeMutation = useCloseJobPickList({ jobPickListId })

  const dataDetailJobPickList = useGetDetailJobPickList({
    jobPickListId,
    jobPickListUserId,
    jobOrderIds: joReferences.filter(jO => jO.isActive).map(jO => jO.jobOrderId)
  })
  const {
    data: detailJobPickList,
    isFetching: isDetailJobPickListFetching,
    isSuccess: isDetailJobPickListFetchingSuccess,
    isError: isDetailJobPickListFetchingError,
    refetch: refetchDetailJobPickList
  } = dataDetailJobPickList

  /* Effects */
  useEffect(() => {
    if (isDetailJobPickListFetchingSuccess && isInitialLoad) {
      setJoReferences(
        detailJobPickList.data.jOReferences.map(jO => ({ ...jO, isActive: isJobPickListStarted ? jO.isActive : true }))
      )
      setIsInitialLoad(false)
    }
  }, [isInitialLoad, isDetailJobPickListFetchingSuccess, detailJobPickList, isJobPickListStarted])

  /* Functions */
  const onClickJobPickListMasterProduct = (row: IListMasterProduct) => {
    setSelectedProduct(row)
    setIsModalPickupOpen(true)
  }

  const onScanOrText = debounce((uniqueCode: string) => {
    getInventory(
      {
        basketCode: uniqueCode,
        masterWarehouseId: detailJobPickList?.data.masterWarehouseId
      },
      {
        onSuccess(data) {
          const response = data?.data
          const isProductExpired = response.expiredDate && dayjs(response.expiredDate).isBefore(dayjs().startOf('day'))
          if (response.masterProductName !== selectedProduct?.productName) {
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
          setInventory(response)
        }
      }
    )
  }, 1000)

  const onFetchInventory = useCallback(
    (uniqueCode: string) => {
      onScanOrText(uniqueCode)
    },
    [onScanOrText]
  )

  const toggleModalJobOrder = useCallback(() => {
    setModalJo(prev => !prev)
  }, [])

  const toggleConfirmationModal = () => setIsConfirmationModalOpen(prev => !prev)

  const handleStartOrEndJobPicklist = () => {
    startOrEndMutation.mutate(
      {
        status: isJobPickListStarted ? 'END' : 'START',
        jOReferences: isJobPickListStarted ? [] : joReferences.filter(jO => jO.isActive).map(jO => jO.jobOrderId)
      },
      {
        onSuccess: response => {
          if (response) {
            // set notif success and middleware listen this event
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: `Success ${isJobPickListStarted ? 'End' : 'Start'} Pick List`
              })
            )
            refetchActiveJobPickList()
            refetchDetailJobPickList()
          }
        }
      }
    )
  }

  const onProductPickUp = (qtyPick: number) => {
    pickUpMutation.mutate(
      {
        jobPickListUserId: activeJobPickList?.data.jobPickListUserId as string,
        productInventoryId: selectedProduct?.productInventoryId as string,
        pickQty: qtyPick.toString()
      },
      {
        onSuccess: () => {
          // set notif success and middleware listen this event
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Success Pick Up Product'
            })
          )
          setIsModalPickupOpen(false)
          refetchActiveJobPickList()
          refetchDetailJobPickList()
        }
      }
    )
  }

  const onClosePickList = () => {
    setIsConfirmationModalOpen(prev => !prev)
    closeMutation.mutate(undefined, {
      onSuccess: response => {
        if (response) {
          // set notif success and middleware listen this event
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Success Close Pick List'
            })
          )
          refetchActiveJobPickList()
          refetchDetailJobPickList()
        }
      }
    })
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Process Job Picklist'
          {...(canManage
            ? {
                action: activeJobPickList?.data.jobPickListId ? (
                  <LoadingButton
                    color={isJobPickListStarted ? 'error' : 'success'}
                    variant='contained'
                    loading={startOrEndMutation.isLoading}
                    disabled={
                      (!joReferences?.some(joReference => joReference.isActive) && !isJobPickListStarted) ||
                      (!detailJobPickList?.data.jobPickListMasterProductList?.length && !isJobPickListStarted)
                    }
                    onClick={handleStartOrEndJobPicklist}
                  >
                    {isJobPickListStarted ? 'End' : 'Start'}
                  </LoadingButton>
                ) : undefined
              }
            : {})}
        />
        <CardContent>
          {activeJobPickList?.data.jobPickListId ? (
            <>
              <Grid container columnSpacing={2} rowSpacing={4} marginLeft={2}>
                <Grid item xs={12} md={6}>
                  <Box display='flex' gap={2}>
                    <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                      <Typography color='#4C4E64AD'>Branch</Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography>{detailJobPickList?.data.masterWarehouseName || '-'}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box display='flex' gap={2}>
                    <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                      <Typography color='#4C4E64AD'>Status</Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    {detailJobPickList?.data.status ? (
                      renderStatus(detailJobPickList.data.status)
                    ) : (
                      <Typography>-</Typography>
                    )}
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box display='flex' gap={2}>
                    <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                      <Typography color='#4C4E64AD'>Job Picklist</Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography
                      onClick={() => setModalJo(true)}
                      color='primary'
                      sx={{ textDecoration: 'underline', cursor: 'pointer' }}
                    >
                      Multiple JO
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box display='flex' gap={2}>
                    <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                      <Typography color='#4C4E64AD'>Created Date</Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography>
                      {isDetailJobPickListFetchingSuccess
                        ? dayjs(detailJobPickList?.data.createdDate).format('DD MMM YYYY')
                        : '-'}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
              <Grid
                container
                spacing={4}
                direction='row'
                justifyContent={'space-between'}
                alignItems='center'
                sx={{ mt: 5 }}
              >
                <Grid item xs={12} md={8}>
                  <Typography variant='h6' mb={3}>
                    Order Details
                  </Typography>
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
              <Grid item xs={12} marginTop={4}>
                <Grid item>
                  <MaterialReactTable
                    columns={columns(onClickJobPickListMasterProduct, canManage, !isJobPickListStarted)}
                    data={
                      detailJobPickList?.data.jobPickListMasterProductList.filter(
                        el =>
                          el.productName.toLocaleLowerCase().includes(searchItems.toLocaleLowerCase()) ||
                          el.productCode.toLocaleLowerCase().includes(searchItems.toLocaleLowerCase())
                      ) ?? []
                    }
                    rowNumberMode='static'
                    initialState={{ density: 'compact' }}
                    enablePinning
                    enableFilters={false}
                    enablePagination={false}
                    enableColumnActions={false}
                    enableTopToolbar={false}
                    enableSorting={false}
                    enableStickyHeader
                    enableStickyFooter
                    muiTableBodyRowProps={params => ({
                      sx: {
                        backgroundColor: !params?.row.original.productInventoryId ? '#FFDD83' : '#FFFFFF',
                        cursor: 'pointer'
                      }
                    })}
                    muiTableHeadRowProps={() => ({
                      sx: {
                        backgroundColor: '#F5F5F7'
                      }
                    })}
                    muiToolbarAlertBannerProps={
                      isDetailJobPickListFetchingError
                        ? {
                            color: 'error',
                            children: 'Error loading data'
                          }
                        : undefined
                    }
                    positionToolbarAlertBanner='bottom'
                    rowCount={detailJobPickList?.data.jobPickListMasterProductList?.length ?? 0}
                    state={{
                      isLoading: isDetailJobPickListFetching,
                      showAlertBanner: isDetailJobPickListFetchingError,
                      showProgressBars: isDetailJobPickListFetching
                    }}
                    muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                  />
                </Grid>
              </Grid>
            </>
          ) : (
            <Typography sx={{ textAlign: 'center', fontStyle: 'italic' }}>No Active Job Pick List Yet.</Typography>
          )}
        </CardContent>
        {canManage ? (
          <CardActions sx={{ justifyContent: 'flex-end' }}>
            <Button
              variant='outlined'
              onClick={toggleConfirmationModal}
              disabled={isJobPickListStarted || joReferences.length !== detailJobPickList?.data.jOReferences.length}
            >
              Close
            </Button>
          </CardActions>
        ) : null}
        <ModalMultipleJobOrder
          openModal={isModalJo}
          toggle={toggleModalJobOrder}
          jOReferences={joReferences}
          isJobPickListStarted={isJobPickListStarted}
          onConfirmButtonClick={({ jOReferences }) => {
            setJoReferences(jOReferences)
            toggleModalJobOrder()
          }}
        />
        <ModalPickup
          open={isModalPickupOpen}
          onClose={() => setIsModalPickupOpen(false)}
          onInventorySearch={onFetchInventory}
          isInventoryFetching={isLoadingGetInventory}
          onPickUp={onProductPickUp}
          onExited={() => {
            setInventory(null)
            pickUpMutation.reset()
          }}
          selectedRow={selectedProduct}
          isPickUpLoading={pickUpMutation.isLoading}
          isPickUpSuccess={pickUpMutation.isSuccess}
          inventory={inventory}
        />
      </Card>
      <ModalConfirmation
        isConfirmButtonLoading={closeMutation.isLoading}
        openModal={isConfirmationModalOpen}
        closed={onClosePickList}
        toggle={toggleConfirmationModal}
      />
    </Stack>
  )
}

export default MainPage
