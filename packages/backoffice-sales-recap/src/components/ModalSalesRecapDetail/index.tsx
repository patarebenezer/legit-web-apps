import React, { useCallback, useMemo } from 'react'
import {
  Dialog,
  DialogContent,
  Typography,
  DialogTitle,
  Box,
  Stepper,
  Step,
  StepLabel,
  StepConnector,
  stepConnectorClasses,
  StepIconProps,
  IconButton
} from '@mui/material'
import { Theme, styled } from '@mui/material/styles'
import { IListOrderDetail, IListSalesRecap } from 'src/types'
import dayjs from 'dayjs'
import { Adjust, CheckCircle, CircleOutlined, Error, Close } from '@mui/icons-material'
import { Commons } from '@backoffice/utils'
import { isEmpty } from 'lodash'

interface IProps {
  openModal: boolean
  toggle?: () => void
  dataSalesRecap?: IListSalesRecap
  dataOrder: IListOrderDetail[] | []
}

const convertStatusToDisplay = (status: string) => {
  switch (status) {
    case 'COMPLETED':
      return 'Selesai'
    case 'CANCELLED':
      return 'Batal'
    case 'READY':
      return 'Siap Diambil'
    case 'CREATED':
      return 'Dalam Proses'
    default:
      return status
  }
}

const getBackgroundColor = (theme: Theme, status?: string | null) => {
  switch (status) {
    case 'COMPLETED':
      return '#e5f8fe'
    case 'READY':
      return '#eefbe5'
    case 'WAITING':
      return '#f3eada'
    case 'CREATED':
      return '#eefbe5'
    case 'CANCELLED':
      return theme.palette.error.main
    default:
      return theme.palette.secondary.light
  }
}

const getColor = (status?: string | null) => {
  switch (status) {
    case 'COMPLETED':
      return '#26c4f6'
    case 'READY':
      return '#72e128'
    case 'WAITING':
      return '#fdb528'
    case 'CREATED':
      return '#72e128'
    default:
      return '#fff'
  }
}

const ModalSalesRecapDetail: React.FC<IProps> = props => {
  const { openModal, toggle, dataSalesRecap, dataOrder } = props
  const salesInfo = useMemo(
    () => [
      {
        label: 'Status',
        value: dataSalesRecap?.status || '-'
      },
      {
        label: 'Queue Number',
        value: dataSalesRecap?.queueNumber || '-'
      },
      {
        label: 'Order Number',
        value: dataSalesRecap?.orderNumber || '-'
      },
      {
        label: 'Bill Number',
        value: dataSalesRecap?.billNumber || '-'
      },
      {
        label: 'Table Number',
        value: dataSalesRecap?.tableNumber || '-'
      },
      {
        label: 'Sales Date',
        value: dataSalesRecap?.salesDate ? dayjs(dataSalesRecap.salesDate, 'YYYY-MM-DD').format('D/M/YYYY') : '-'
      },
      {
        label: 'Sales Mode',
        value: dataSalesRecap?.salesMode || '-'
      },
      {
        label: 'Order Created Date',
        value: dataSalesRecap?.createdDateTime
          ? dayjs(dataSalesRecap?.createdDateTime, 'DD-MM-YYYY HH:mm').format('D/M/YYYY H:mm:ss')
          : '-'
      }
    ],
    [dataSalesRecap]
  )

  const stepsLabel = useMemo(
    () => [
      {
        label: 'Created',
        timestamp: dataSalesRecap?.createdDateTime || '-'
      },
      {
        label: 'Ready to Pickup',
        timestamp: dataSalesRecap?.readyToPickupDateTime || '-'
      },
      {
        label: 'Completed',
        timestamp: dataSalesRecap?.completedDateTime || '-'
      }
    ],
    [dataSalesRecap]
  )

  const outletInfo = useMemo(
    () => [
      {
        label: 'Brand',
        value: dataSalesRecap?.brand || '-'
      },
      {
        label: 'Outlet',
        value: dataSalesRecap?.outlet || '-'
      }
    ],
    [dataSalesRecap]
  )

  const customerInfo = useMemo(
    () => [
      {
        label: 'Customer Code',
        value: dataSalesRecap?.customerCode || '-'
      },
      {
        label: 'Customer Name',
        value: dataSalesRecap?.customerName || '-'
      },
      {
        label: 'Mobile Number',
        value: dataSalesRecap?.mobileNumber || '-'
      },
      {
        label: 'Email',
        value: dataSalesRecap?.email || '-'
      }
    ],
    [dataSalesRecap]
  )

  const paymentInfo = useMemo(
    () => [
      {
        label: 'Currency',
        value: dataSalesRecap?.token ? `${dataSalesRecap.token} Token` : 'Rupiah',
        fz: 14
      },
      {
        label: 'Payment Method',
        value: dataSalesRecap?.paymentMethod || '-',
        fz: 14
      },
      {
        label: 'Platform',
        value: dataSalesRecap?.platform || '-',
        fz: 14
      },
      {
        label: 'Subtotal Token',
        value: Commons.numberSeparator(dataSalesRecap?.subTotal || 0),
        fz: 16
      },
      {
        label: 'Subtotal (Rp)',
        value: `Rp ${Commons.numberSeparator(dataSalesRecap?.idrSubTotal || 0)}`,
        fz: 16
      },
      {
        label: 'Total Amount Token',
        value: Commons.numberSeparator(dataSalesRecap?.totalAmount || 0),
        fz: 16
      },
      {
        label: 'Total Amount (Rp)',
        value: `Rp ${Commons.numberSeparator(dataSalesRecap?.idrTotalAmount || 0)}`,
        fz: 16
      }
    ],
    [dataSalesRecap]
  )

  const renderStatus = useCallback(
    (status: string) => (
      <Box
        sx={theme => ({
          backgroundColor: getBackgroundColor(theme, status),
          borderRadius: '16px',
          color: getColor(status),
          px: '6px',
          py: '3px',
          textAlign: 'center',
          alignItems: 'center',
          fontSize: '12px'
        })}
      >
        {convertStatusToDisplay(status)}
      </Box>
    ),
    []
  )

  const CustomConnector = styled(StepConnector)(({ theme }) => ({
    [`&.${stepConnectorClasses.alternativeLabel}`]: {
      top: 10
    },
    [`&.${stepConnectorClasses.active}`]: {
      [`& .${stepConnectorClasses.line}`]: {
        borderColor: theme.palette.primary.main
      }
    },
    [`&.${stepConnectorClasses.completed}`]: {
      [`& .${stepConnectorClasses.line}`]: {
        borderColor: theme.palette.primary.main
      }
    },
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: '#BBBCC4',
      borderWidth: 3,
      borderRadius: 1
    }
  }))

  const customStepIcon = useCallback((stepIconProps: StepIconProps) => {
    const { active, completed, error } = stepIconProps

    if (error) {
      return <Error color='error' />
    } else if (completed) {
      return <CheckCircle color='primary' />
    } else if (active) {
      return <Adjust color='primary' />
    }
    return <CircleOutlined sx={{ color: '#BBBCC4' }} />
  }, [])

  const renderStepper = useMemo(() => {
    let activeStep = 0
    if (dataSalesRecap?.completedDateTime) {
      activeStep = 3
    } else if (dataSalesRecap?.readyToPickupDateTime) {
      activeStep = 1
    }

    if (dataSalesRecap?.cancelledDateTime && !stepsLabel.find(e => e.label === 'Cancelled')) {
      activeStep++
      stepsLabel.splice(activeStep, 0, {
        label: 'Cancelled',
        timestamp: dataSalesRecap?.cancelledDateTime || '-'
      })
    }

    return (
      <Stepper activeStep={activeStep} orientation='vertical' connector={<CustomConnector />}>
        {stepsLabel.map(e => {
          return (
            <Step key={e.label}>
              <StepLabel error={e.label === 'Cancelled'} StepIconComponent={customStepIcon}>
                <Typography fontSize={14}>{e.label}</Typography>
                <Typography fontSize={14}>{e.timestamp}</Typography>
                {e.label === 'Cancelled' && <Typography fontSize={14}>{dataSalesRecap?.cancelReason}</Typography>}
              </StepLabel>
            </Step>
          )
        })}
      </Stepper>
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [customStepIcon, dataSalesRecap, stepsLabel])

  const renderMain = useMemo(() => {
    return (
      <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
        <DialogTitle fontSize={20} display='flex' justifyContent='space-between' alignItems='center'>
          Sales Recap Detail
          <IconButton onClick={toggle}>
            <Close sx={{ color: '#4C4E648A' }} />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {/*SALES INFORMATION*/}
          <Box mb={4}>
            {salesInfo.map(e => (
              <Box
                key={e.label}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 1,
                  paddingY: 2,
                  borderBottom: e.label === 'Table Number' ? 1 : 0,
                  borderBottomColor: '#E9E9EC'
                }}
              >
                <Typography fontSize={14} color='#4C4E64AD'>
                  {e.label}
                </Typography>
                {e.label === 'Status' ? renderStatus(e.value) : <Typography fontSize={14}>{e.value}</Typography>}
              </Box>
            ))}
          </Box>

          {/*STATUS DETAIL*/}
          <Box mb={4}>
            <Typography fontSize={20}>Status Detail</Typography>
            {renderStepper}
          </Box>

          {/*BRAND & OUTLET INFO*/}
          <Box mb={4}>
            <Typography fontSize={20}>Brand and Outlet Information</Typography>
            {outletInfo.map(e => (
              <Box key={e.label} sx={{ display: 'flex', py: 2, gap: 4 }}>
                <Typography width='70px' fontSize={14} color='#4C4E64AD'>
                  {e.label}
                </Typography>
                <Typography fontSize={14}>{e.value}</Typography>
              </Box>
            ))}
          </Box>

          {/*CUSTOMER DETAIL*/}
          <Box mb={4}>
            <Typography fontSize={20}>Customer Details</Typography>
            {customerInfo.map(e => (
              <Box key={e.label} sx={{ display: 'flex', py: 2, gap: 4 }}>
                <Typography width='120px' fontSize={14} color='#4C4E64AD'>
                  {e.label}
                </Typography>
                <Typography fontSize={14}>{e.value}</Typography>
              </Box>
            ))}
          </Box>

          {/*ORDER LIST*/}
          <Box mb={4}>
            <Typography fontSize={20}>Order List</Typography>
            {dataOrder.map((e, idx) => (
              <Box key={idx.toString()} sx={{ display: 'flex', justifyContent: 'space-between', py: 2 }}>
                <Box>
                  <Typography fontSize={16} fontWeight='500'>
                    {e.menu}
                  </Typography>
                  <Box component='span'>
                    <Typography fontSize={12}>
                      ID: {e.menuCode} • {e.menuCategoryDetails}
                    </Typography>
                    {!isEmpty(e.variants) && <Typography fontSize={12}>{e.variants}</Typography>}
                    {!isEmpty(e.notes) && <Typography fontSize={12}>{e.notes}</Typography>}
                  </Box>
                </Box>
                <Typography fontSize={16}>{e.menuQty}x</Typography>
              </Box>
            ))}
          </Box>

          {/*PAYMENT SUMMARY*/}
          <Box>
            <Typography fontSize={20}>Payment Summary</Typography>
            {paymentInfo.map(e => (
              <Box
                key={e.label}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 1,
                  paddingY: 2,
                  borderBottom: e.label === 'Platform' ? 1 : 0,
                  borderBottomColor: '#E9E9EC'
                }}
              >
                <Typography fontSize={e.fz} color='#4C4E64AD'>
                  {e.label}
                </Typography>
                <Typography fontSize={14}>{e.value}</Typography>
              </Box>
            ))}
          </Box>
        </DialogContent>
      </Dialog>
    )
  }, [customerInfo, dataOrder, openModal, outletInfo, paymentInfo, renderStatus, renderStepper, salesInfo, toggle])

  return renderMain
}

export default ModalSalesRecapDetail
