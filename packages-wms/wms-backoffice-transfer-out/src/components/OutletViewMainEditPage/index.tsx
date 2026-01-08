/* React Imports */
import React, { useState, useCallback, useMemo, useEffect } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Box,
  Typography,
  Chip,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Stack,
  Button,
  styled,
  tableCellClasses
} from '@mui/material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import dayjs from 'dayjs'
import { useRouter } from 'next/router'
import { formatNumber } from 'src/utils'
import { LoadingButton } from '@mui/lab'
import { startCase, toLower } from 'lodash'
import { QuantityWarningModal, ModalSubmit } from 'src/components'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { useGetDetailTransferOut, useGetProductListOutlet, useShipTransferOut } from 'src/hooks'

/* Type Imports */
import type { IListSite, TDataInformation, TStateModal } from 'src/types'

type IProps = {
  transferOutId: string
  setSelectedItem: React.Dispatch<any>
  setTransferReqId: React.Dispatch<any>
  setDataInformation: React.Dispatch<TDataInformation>
  onHandleMaintainExpDate: (data: boolean) => void
}

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const OutletViewMainEditPage: React.FC<IProps> = props => {
  const { transferOutId, setSelectedItem, setTransferReqId, onHandleMaintainExpDate, setDataInformation } = props

  /* States */
  const [isQuantityWarningModalOpen, setIsQuantityWarningModalOpen] = useState(false)
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [modalState, setModalState] = useState<TStateModal>({
    openModal: false,
    title: '',
    labelMain: '',
    onClickMain() {}
  })

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  /* Queries */
  const dataDetailTransferOut = useGetDetailTransferOut({ transferOutId })
  const { data: detailTransferOut, refetch: refetchDetail, isSuccess: isSuccessDetail } = dataDetailTransferOut

  const productListData = useGetProductListOutlet({
    transferRequestId: detailTransferOut?.data.data.transferRequestId || ''
  })
  const { data: dataProductList, refetch: refetchProductList, isSuccess: isSuccessProductList } = productListData

  /* Mutations */
  const { mutate: mutationShip, isLoading: isLoadingShip } = useShipTransferOut()

  /** Useeffect */
  useEffect(() => {
    if (isSuccessDetail) {
      const res = detailTransferOut?.data.data
      setTransferReqId(res.transferRequestId)
      onHandleMaintainExpDate(res.originMasterWarehouse.isMaintainExpiredDate)
      setDataInformation({
        actualDate: res.actualDate,
        deliveryDate: res.deliveryDate,
        destinationMasterWarehouse: res.destinationMasterWarehouse.masterWarehouseName,
        originMasterWarehouse: res.originMasterWarehouse.masterWarehouseName,
        transferOutCode: res.transferOutCode,
        transferOutStatus: res.transferOutStatus,
        transferRequestCode: res.transferRequestCode,
        transferRequestStatus: res.transferRequestStatus
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    detailTransferOut?.data.data,
    detailTransferOut?.data.data.originMasterWarehouse.isMaintainExpiredDate,
    detailTransferOut?.data.data.transferRequestId,
    isSuccessDetail
  ])

  /* Functions */
  const onResetModalState = () => {
    setModalState({
      openModal: false,
      title: '',
      labelMain: '',
      onClickMain() {}
    })
  }

  const onShipTransferOut = useCallback(() => {
    mutationShip(
      {
        id: transferOutId,
        sites: selectedSite?.sitesCode
      },
      {
        onSuccess: data => {
          if (data) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Ship Transfer Out'
              })
            )
            refetchDetail()
            refetchProductList()
            onResetModalState()
          }
        }
      }
    )
  }, [dispatch, mutationShip, refetchDetail, refetchProductList, transferOutId, selectedSite])

  const onClickSavePackage = useCallback(() => {
    setModalState({
      ...modalState,
      title: 'Are You Sure Want to Ship This Data',
      labelMain: 'Shipped',
      onClickMain() {
        onShipTransferOut()
      },
      openModal: true
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modalState, onShipTransferOut])

  /* Variables */
  const totalUnpickedItem = useMemo(() => {
    return (
      dataProductList?.data.data.reduce((total, item) => {
        if (item.qtyPicked > 0) return total
        return total + 1
      }, 0) ?? 0
    )
  }, [dataProductList])

  if (!isSuccessDetail || !isSuccessProductList) return null

  return (
    <Card>
      <CardHeader
        title='Transfer Out'
        sx={{
          borderBottomWidth: '1px',
          borderBottomStyle: 'solid',
          borderBottomColor: 'divider',
          marginBottom: '20px'
        }}
      />
      <CardContent>
        <Grid container columnSpacing={2} rowSpacing={4}>
          <Grid item xs={12} md={3}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>TR Number</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{detailTransferOut?.data.data.transferRequestCode || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={3}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Origin</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{detailTransferOut?.data.data.originMasterWarehouse.masterWarehouseName || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={3}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>TO Number</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{detailTransferOut?.data.data.transferOutCode || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={3}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Status</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              {detailTransferOut ? (
                <Chip
                  size='small'
                  label={startCase(toLower(detailTransferOut.data.data.transferOutStatus))}
                  color='primary'
                />
              ) : (
                <Typography>-</Typography>
              )}
            </Box>
          </Grid>
          <Grid item xs={12} md={3}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Delivery Date</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>
                {detailTransferOut ? dayjs(detailTransferOut.data.data.deliveryDate).format('DD MMM YYYY') : '-'}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={3}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Destination</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>
                {detailTransferOut?.data.data.destinationMasterWarehouse.masterWarehouseName || '-'}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={3}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Actual</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>
                {detailTransferOut.data.data.actualDate
                  ? dayjs(detailTransferOut.data.data.actualDate).format('DD MMM YYYY')
                  : '-'}
              </Typography>
            </Box>
          </Grid>
        </Grid>
        <Typography variant='h6' mb={3}>
          Order Details
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <StyledTableCell width={60} align='center'>
                  No
                </StyledTableCell>
                <StyledTableCell width={60} align='center'>
                  Action
                </StyledTableCell>
                <StyledTableCell>Item Code</StyledTableCell>
                <StyledTableCell>Item Name</StyledTableCell>
                <StyledTableCell align='center'>Qty Req</StyledTableCell>
                <StyledTableCell align='center'>Picked Qty</StyledTableCell>
                <StyledTableCell align='center'>Outstanding Qty</StyledTableCell>
                <StyledTableCell align='center'>UOM</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {dataProductList?.data?.data.map((product, index) => {
                return (
                  <TableRow key={index}>
                    <TableCell align='center'>{index + 1}</TableCell>
                    <TableCell align='center'>
                      <Button
                        size='small'
                        variant='outlined'
                        style={{
                          color:
                            detailTransferOut?.data.data.transferOutStatus !== 'READY_TO_PACK' ||
                            product.qtyOutstanding <= 0
                              ? '#4c4e6461'
                              : '#666cff'
                        }}
                        onClick={() => setSelectedItem(product)}
                        disabled={
                          detailTransferOut?.data.data.transferOutStatus !== 'READY_TO_PACK' ||
                          product.qtyOutstanding <= 0
                        }
                      >
                        Add
                      </Button>
                    </TableCell>
                    <TableCell>{product.productCode ?? '-'}</TableCell>
                    <TableCell>{product.productName ?? '-'}</TableCell>
                    <TableCell align='center'>
                      {product.qtyRequest == null ? '-' : formatNumber(product.qtyRequest)}
                    </TableCell>
                    <TableCell align='center'>
                      {product.qtyPicked == null ? '-' : formatNumber(product.qtyPicked)}
                    </TableCell>
                    <TableCell align='center'>
                      {product.qtyOutstanding == null ? '-' : formatNumber(product.qtyOutstanding)}
                    </TableCell>
                    <TableCell align='center'>{product.unitOfMeasure ?? '-'}</TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </TableContainer>
        <Stack direction='row' justifyContent='flex-end' spacing={3} sx={{ mt: 5 }}>
          <LoadingButton
            size='large'
            variant='outlined'
            loading={isNavigatingBack}
            onClick={() => {
              router.push('/wms/transfer-out')
              setIsNavigatingBack(true)
            }}
          >
            Back
          </LoadingButton>
          <LoadingButton
            size='large'
            variant='contained'
            onClick={() => {
              if (totalUnpickedItem > 0) return setIsQuantityWarningModalOpen(true)
              onClickSavePackage()
            }}
            disabled={
              detailTransferOut?.data.data.deliveryOrderId !== null || !detailTransferOut.data.data.canSaveOrShip
            }
            loading={isLoadingShip}
          >
            Shipped
          </LoadingButton>
        </Stack>
      </CardContent>
      <QuantityWarningModal
        open={isQuantityWarningModalOpen}
        onClose={() => setIsQuantityWarningModalOpen(false)}
        totalUnpickedItem={totalUnpickedItem}
        onConfirmButtonClick={onShipTransferOut}
      />
      <ModalSubmit
        labelMain={modalState.labelMain}
        open={modalState.openModal}
        onYes={modalState.onClickMain}
        title={modalState.title}
        onClose={onResetModalState}
      />
    </Card>
  )
}

export default OutletViewMainEditPage
