/* React Imports */
import React, { useContext, useState, useEffect } from 'react'

/* MUI Imports */
import { Card, CardHeader, CardContent, Grid, Box, Typography, Chip } from '@mui/material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import dayjs from 'dayjs'
import MaterialReactTable from 'material-react-table'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { orderDetailColumns } from 'src/helpers'
import { formatSentence, formatNumber } from 'src/utils'
import { NotReceivedConfirmationModal } from 'src/components'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import {
  useGetDetailTransferIn,
  useGetProductListTransferIn,
  useTransferInContext,
  useRegisterTransferIn
} from 'src/hooks'

/* Type Imports */
import type { IListSite, IProductList } from 'src/types'

const MainDetailPage: React.FC = () => {
  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [isNotReceivedConfirmationModalOpen, setIsNotReceivedConfirmationModalOpen] = useState(false)
  const [itemToBeUnreceived, setItemToBeUnreceived] = useState<IProductList | null>(null)

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const { transferOutId, setTransferInDetail, setSelectedProduct } = useTransferInContext()

  /* Mutations */
  const {
    mutate: registerTransferIn,
    reset: resetRegisterTransferIn,
    isLoading: isRegisteringTransferIn,
    isSuccess: isSuccessRegisterTransferIn
  } = useRegisterTransferIn()

  /* Queries */
  const dataDetailTransferIn = useGetDetailTransferIn({ transferOutId })
  const {
    data: detailTransferIn,
    isSuccess: isDetailTransferInFetchingSuccess,
    refetch: refetchDetailTransferIn
  } = dataDetailTransferIn

  const dataProductListTransferIn = useGetProductListTransferIn({ transferOutId, sites: selectedSite?.sitesCode })
  const {
    data: productListTransferIn,
    isLoading: isFetchingProductList,
    isError: isFetchProductListFailed,
    refetch: refetchProductList
  } = dataProductListTransferIn

  /* Functions */
  const setItemAsNotReceived = () => {
    registerTransferIn(
      {
        ...(itemToBeUnreceived?.productId ? { productId: itemToBeUnreceived.productId } : {}),
        productInventoryId: itemToBeUnreceived?.productInventoryId as string,
        expiredDate: isDestinationMaintainExpiredDate ? itemToBeUnreceived?.expiredDate ?? '' : '',
        sites: selectedSite?.sitesCode,
        transferInInventoryId: null,
        transferOutId: detailTransferIn?.data.transferOutId as string,
        masterProductId: itemToBeUnreceived?.masterProductId as number,
        qtyBucket: 0,
        qtyReceived: 0,
        qtyNotReceived: itemToBeUnreceived?.qtyShipped as number,
        documents: [],
        returnList: []
      },
      {
        onSuccess: () => {
          setIsNotReceivedConfirmationModalOpen(false)
          refetchDetailTransferIn()
          refetchProductList()
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Item successfully marked as not received'
            })
          )
        }
      }
    )
  }

  /* Effects */
  useEffect(() => {
    if (isDetailTransferInFetchingSuccess) {
      setTransferInDetail(detailTransferIn)
    }
  }, [setTransferInDetail, isDetailTransferInFetchingSuccess, detailTransferIn])

  /* Variables */
  const isOriginMaintainExpiredDate = !!detailTransferIn?.data.originMasterWarehouse.isMaintainExpiredDate
  const isDestinationMaintainExpiredDate = !!detailTransferIn?.data.destinationMasterWarehouse.isMaintainExpiredDate
  const canManage = Boolean(
    ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])
  )

  return (
    <Card>
      <CardHeader
        title='Transfer In Detail'
        action={
          <LoadingButton
            loading={isNavigatingBack}
            onClick={() => {
              router.back()
              setIsNavigatingBack(true)
            }}
          >
            Cancel
          </LoadingButton>
        }
      />
      <CardContent>
        <Grid container columnSpacing={2} rowSpacing={4} marginLeft={2}>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>TR Number</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{detailTransferIn?.data.transferRequestCode || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Delivery Date</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>
                {detailTransferIn?.data.deliveryDate
                  ? dayjs(detailTransferIn.data.deliveryDate).format('DD MMM YYYY')
                  : '-'}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Actual Date</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>
                {detailTransferIn?.data.actualDate
                  ? dayjs(detailTransferIn.data.actualDate).format('DD MMM YYYY')
                  : '-'}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>TI Number</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{detailTransferIn?.data.transferInCode || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Origin</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{detailTransferIn?.data.originMasterWarehouse.masterWarehouseName || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Status</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              {detailTransferIn ? (
                <Chip
                  size='small'
                  label={formatSentence(detailTransferIn.data.transferRequestStatus)}
                  color='primary'
                />
              ) : (
                <Typography>-</Typography>
              )}
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>TO Number</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{detailTransferIn?.data.transferOutCode || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Package Qty</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>
                {detailTransferIn?.data.qtyPackage == null ? '-' : formatNumber(detailTransferIn.data.qtyPackage)}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Destination</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{detailTransferIn?.data.destinationMasterWarehouse.masterWarehouseName || '-'}</Typography>
            </Box>
          </Grid>
        </Grid>
        <Grid item xs={12} marginTop={4}>
          <Typography variant='h6' mb={3}>
            Order Details
          </Typography>
          <MaterialReactTable
            columns={orderDetailColumns({
              canManage,
              onProcessButtonClick: product => setSelectedProduct(product),
              onNotReceivedButtonClick: product => {
                setIsNotReceivedConfirmationModalOpen(true)
                setItemToBeUnreceived(product)
              }
            })}
            data={productListTransferIn?.data ?? []}
            enableFilters={false}
            enableColumnActions={false}
            enableTopToolbar={false}
            enableSorting={false}
            enableStickyHeader
            enableStickyFooter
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
              isFetchProductListFailed
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            positionToolbarAlertBanner='bottom'
            state={{
              density: 'compact',
              isLoading: isFetchingProductList,
              showAlertBanner: isFetchProductListFailed,
              showProgressBars: isFetchingProductList,
              columnVisibility: {
                expiredDate: isOriginMaintainExpiredDate && isDestinationMaintainExpiredDate
              }
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </Grid>
      </CardContent>
      <NotReceivedConfirmationModal
        open={isNotReceivedConfirmationModalOpen}
        isConfirmButtonLoading={isRegisteringTransferIn}
        isConfirmButtonDisabled={isSuccessRegisterTransferIn}
        onClose={() => setIsNotReceivedConfirmationModalOpen(false)}
        onConfirmButtonClick={setItemAsNotReceived}
        onExited={() => {
          setItemToBeUnreceived(null)
          resetRegisterTransferIn()
        }}
      />
    </Card>
  )
}

export default MainDetailPage
