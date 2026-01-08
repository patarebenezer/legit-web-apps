/* React Imports */
import React, { useContext, useEffect, useCallback, useMemo, useState } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Box,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Typography,
  TextField,
  Button,
  tableCellClasses,
  styled,
  Breadcrumbs,
  Stack
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, Add } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import Link from 'next/link'
import dayjs from 'dayjs'
import numbro from 'numbro'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { formatSentence } from 'src/utils'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { numericFormatter } from 'react-number-format'
import { AddExtraItemModal } from 'src/components'
import { useGetDetailJobScaling, useStartEndJobScaling } from 'src/hooks'

/* Type Imports */
import type { NumericFormatProps } from 'react-number-format'
import type { IListJobOrderMasterProduct } from 'src/types'

const format = (value: number, props?: NumericFormatProps) =>
  numericFormatter(value.toString(), { decimalScale: 5, thousandSeparator: ',', ...(props ? props : {}) })

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/job-scaling' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Production</Typography>
  </Link>,
  <Link key='3' href='/wms/job-scaling' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Job Scalling</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Detail Job Scalling
  </Typography>
]

interface IProps {
  jobOrderId: string
  setJobScalingId: React.Dispatch<React.SetStateAction<string>>
  setSelectedJobOrderMasterProductId: React.Dispatch<React.SetStateAction<string>>
}

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const DetailPage: React.FC<IProps> = props => {
  const { jobOrderId, setJobScalingId, setSelectedJobOrderMasterProductId } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)

  /* States */
  const [isAddExtraItemModalOpen, setIsAddExtraItemModalOpen] = useState(false)
  const [availableItemForAddExtra, setAvailableItemForAddExtra] = useState<
    Array<IListJobOrderMasterProduct & { availableExtraQty: number }>
  >([])

  /* Queries */
  const dataDetailJobScaling = useGetDetailJobScaling({ jobOrderId })
  const {
    data: detailJobScaling,
    isSuccess: isDetailJobScalingFetchingSuccess,
    refetch: refetchDetailJobScaling
  } = dataDetailJobScaling

  /* Mutations */
  const startOrEndMutation = useStartEndJobScaling({ jobOrderId })

  /* Variables */
  const canManage = Boolean(
    ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])
  )
  const isScalingEverBeenStarted = Boolean(detailJobScaling?.data.jobScalingId)
  const isScalingEnded = detailJobScaling?.data.status === 'READY_TO_COOK'
  const isScalingStartedByOther = Boolean(
    isScalingEverBeenStarted && !detailJobScaling?.data.isStart && !isScalingEnded
  )

  /* Functions */
  const handleStartOrEndJobScaling = useCallback(() => {
    startOrEndMutation.mutate(
      { status: isScalingEverBeenStarted ? 'END' : 'START' },
      {
        onSuccess: (data: any) => {
          if (data) {
            // set notif success and middleware listen this event
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: `Success ${isScalingEverBeenStarted ? 'End' : 'Start'} Scaling`
              })
            )
            refetchDetailJobScaling()
          }
        }
      }
    )
  }, [dispatch, refetchDetailJobScaling, startOrEndMutation, isScalingEverBeenStarted])

  /* Effects */
  useEffect(() => {
    if (isDetailJobScalingFetchingSuccess) {
      if (detailJobScaling.data.jobScalingId) {
        setJobScalingId(detailJobScaling.data.jobScalingId)
      }

      const availableExtraProductList = detailJobScaling.data.jobOrderMasterProductList.reduce(
        (total, product) => {
          const totalExtraQty =
            detailJobScaling.data.jobOrderExtraMasterProductList?.reduce((totalExtra, extraProduct) => {
              if (extraProduct.productCode !== product.productCode) return totalExtra

              return totalExtra + extraProduct.extraQty
            }, 0) ?? 0
          const isProductTotallyPicked = product.outstandingQty <= 0

          if (isProductTotallyPicked && totalExtraQty < product.reqQty) {
            return [...total, { ...product, availableExtraQty: numbro(product.reqQty).subtract(totalExtraQty).value() }]
          } else {
            return total
          }
        },
        [] as typeof availableItemForAddExtra
      )

      setAvailableItemForAddExtra(availableExtraProductList)
    }
  }, [setJobScalingId, isDetailJobScalingFetchingSuccess, detailJobScaling])

  const RenderMain = useMemo(
    () => (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader
            title='Job Scaling Detail'
            {...(canManage && !isScalingEnded
              ? {
                  action: (
                    <LoadingButton
                      variant='contained'
                      color={!isScalingEverBeenStarted ? 'success' : 'error'}
                      loading={startOrEndMutation.isLoading}
                      disabled={isScalingEnded || isScalingStartedByOther}
                      onClick={handleStartOrEndJobScaling}
                    >
                      {!isScalingEverBeenStarted ? 'Start' : 'End'}
                    </LoadingButton>
                  )
                }
              : {})}
          />
          <CardContent>
            <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: 2, mb: 2 }}>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>JO Number</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{detailJobScaling?.data.jobOrderCode || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Warehouse</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{detailJobScaling?.data.masterWarehouseName || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Yield</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>
                    {detailJobScaling ? `${detailJobScaling.data.yield} ${detailJobScaling.data.baseUOM}` : '-'}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Item Code</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{detailJobScaling?.data.productCode || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>JO Date</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>
                    {detailJobScaling ? dayjs(detailJobScaling.data.jobOrderDate).format('DD MMM YYYY') : '-'}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Status</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{detailJobScaling ? formatSentence(detailJobScaling.data.status) : '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Item Name</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{detailJobScaling?.data.productName || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Finish Date</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>
                    {detailJobScaling?.data.finishDate
                      ? dayjs(detailJobScaling.data.finishDate).format('DD MMM YYYY')
                      : '-'}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Dedicated Loc</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{detailJobScaling?.data.dedicatedWarehouseName || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>UOM Conversion</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{detailJobScaling?.data.uOMConversion || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Expected Qty</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>
                    {`${detailJobScaling?.data.baseExpectedQty || ''} ${detailJobScaling?.data.baseUOM || ''}`}
                    <Typography display='inline' fontWeight='bold'>
                      <br />
                      or
                      <br />
                    </Typography>
                    {`${detailJobScaling?.data.expectedQty || ''} ${detailJobScaling?.data.uOMConversion || ''}`}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Total Price</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{format(detailJobScaling?.data.totalPrice || 0, { prefix: 'IDR ' })}</Typography>
                </Box>
              </Grid>
            </Grid>
            <TextField label='Additional Info' value={detailJobScaling?.data.additionalInfo || ''} fullWidth disabled />
            <Typography sx={{ fontSize: 'small', textAlign: 'right', mt: 1, mr: 4 }}>
              {detailJobScaling?.data.additionalInfo?.length || 0} / 120
            </Typography>
            <Typography variant='h6' sx={{ mb: 3 }}>
              Details
            </Typography>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    {canManage ? <StyledTableCell align='center'>Action</StyledTableCell> : null}
                    <StyledTableCell>Item Code</StyledTableCell>
                    <StyledTableCell>Item Name</StyledTableCell>
                    <StyledTableCell align='center'>Request Qty</StyledTableCell>
                    <StyledTableCell align='center'>Picked Qty</StyledTableCell>
                    <StyledTableCell align='center'>Outstanding Qty</StyledTableCell>
                    <StyledTableCell align='center'>UOM</StyledTableCell>
                    <StyledTableCell align='center'>Unit Price</StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {detailJobScaling?.data.jobOrderMasterProductList.map((product, index) => (
                    <TableRow key={index}>
                      {canManage ? (
                        <TableCell align='center'>
                          <Button
                            size='small'
                            variant='outlined'
                            sx={theme => ({
                              color:
                                !isScalingEverBeenStarted ||
                                isScalingEnded ||
                                isScalingStartedByOther ||
                                product.outstandingQty <= 0
                                  ? undefined
                                  : `${theme.palette.primary.main} !important`
                            })}
                            disabled={
                              !isScalingEverBeenStarted ||
                              isScalingEnded ||
                              isScalingStartedByOther ||
                              product.outstandingQty <= 0
                            }
                            onClick={() => setSelectedJobOrderMasterProductId(product.jobOrderMasterProductId)}
                          >
                            Add
                          </Button>
                        </TableCell>
                      ) : null}
                      <TableCell>{product.productCode}</TableCell>
                      <TableCell>{product.productName}</TableCell>
                      <TableCell align='center'>{format(product.reqQty)}</TableCell>
                      <TableCell align='center'>{format(product.pickedQty)}</TableCell>
                      <TableCell align='center'>
                        {format(product.outstandingQty <= 0 ? 0 : product.outstandingQty)}
                      </TableCell>
                      <TableCell align='center'>{product.uOM}</TableCell>
                      <TableCell align='center'>{format(product.unitPrice, { prefix: 'IDR ' })}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            {canManage ? (
              <Button
                size='large'
                variant='outlined'
                startIcon={<Add />}
                sx={{ my: 5 }}
                disabled={!availableItemForAddExtra.length || !isScalingEverBeenStarted || isScalingStartedByOther}
                onClick={() => setIsAddExtraItemModalOpen(true)}
              >
                Add Extra
              </Button>
            ) : null}
            {detailJobScaling?.data.jobOrderExtraMasterProductList?.length ? (
              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <StyledTableCell>Product Code</StyledTableCell>
                      <StyledTableCell>Product Name</StyledTableCell>
                      <StyledTableCell align='center'>Extra Qty</StyledTableCell>
                      <StyledTableCell align='center'>UOM</StyledTableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {detailJobScaling.data.jobOrderExtraMasterProductList.map((product, index) => (
                      <TableRow key={index}>
                        <TableCell>{product.productCode}</TableCell>
                        <TableCell>{product.productName}</TableCell>
                        <TableCell align='center'>{format(product.extraQty)}</TableCell>
                        <TableCell align='center'>{product.uOM}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : null}
          </CardContent>
          <AddExtraItemModal
            open={isAddExtraItemModalOpen}
            onClose={() => setIsAddExtraItemModalOpen(false)}
            jobScalingId={detailJobScaling?.data.jobScalingId || null}
            availableProducts={availableItemForAddExtra}
            onSuccessPickProduct={() => refetchDetailJobScaling()}
          />
        </Card>
      </Stack>
    ),
    [
      canManage,
      startOrEndMutation.isLoading,
      detailJobScaling,
      handleStartOrEndJobScaling,
      setSelectedJobOrderMasterProductId,
      isScalingEverBeenStarted,
      isScalingEnded,
      isScalingStartedByOther,
      isAddExtraItemModalOpen,
      availableItemForAddExtra,
      refetchDetailJobScaling
    ]
  )

  return RenderMain
}

export default DetailPage
