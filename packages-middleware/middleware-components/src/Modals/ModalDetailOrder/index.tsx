import React from 'react';
import { Box, Dialog, DialogContent, DialogTitle, Grid, IconButton, Step, StepConnector, StepIconProps, StepLabel, Stepper, Typography, stepConnectorClasses, styled } from '@mui/material';
import { Adjust, Cancel, CheckCircle, CircleOutlined, Close } from '@mui/icons-material';
import { isEmpty } from 'lodash';
import { ORDER_STATUS, OrdersType, ORDER_CHANNEL, ORDER_TYPE } from '@middleware/types';
import { helpers } from '@middleware/utils';
import dayjs from 'dayjs';

type ModalDetailOrderProps = {
  isOpen: boolean;
  onClose: () => void;
  data: OrdersType.OrderDetailData | null;
};

const ModalDetailOrder = (props: ModalDetailOrderProps) => {
  const { isOpen, onClose, data } = props;

  const isRenderProgress = () => {
    switch (data?.orderChannel) {
    case ORDER_CHANNEL.GOJEK:
    case ORDER_CHANNEL.GRAB:
    case ORDER_CHANNEL.SHOPEE:
      return true;
    default:
      return false;
    }
  };

  const steps = [
    {
      label: 'Pesanan Masuk',
      key: ORDER_STATUS.CREATED
    },
    {
      label: 'Siap Diambil',
      key: ORDER_STATUS.FOOD_READY
    },
    {
      label: 'Sudah Diterima',
      key: ORDER_STATUS.COMPLETED
    }
  ];

  // if order type === grab delivery
  if (data?.orderChannel === ORDER_CHANNEL.GRAB && data?.serviceType === ORDER_TYPE.DELIVERY) {
    steps.splice(2, 0, {
      label: 'Dalam Perjalanan',
      key: ORDER_STATUS.IN_DELIVERY
    });
  };

  const renderDetailOrderInfo = (label: string, value: string) => (
    <Grid container key={label} spacing={5}>
      <Grid item xs={3}>{label}</Grid>
      <Grid item xs={1} textAlign='right'>:</Grid>
      <Grid item xs={8}>{value}</Grid>
    </Grid>
  );

  const renderDetailOrderItem = (
    item: {
      label: string;
      value: string;
    },
    index: number,
    isStrikeThrough: boolean
  ) => {
    let style = {};
    if (isStrikeThrough && item.label === 'Price') {
      style = { textDecoration: 'line-through' };
    }

    return (
      <Grid container key={item.label} spacing={5}>
        <Grid item xs={0.5} textAlign='right'>{item.label === 'Menu' ? index + 1 : ''}</Grid>
        <Grid item xs={2.5}>{item.label}</Grid>
        <Grid item xs={1} textAlign='right'>:</Grid>
        <Grid item xs={8} sx={{ ...style }}>{item.value}</Grid>
      </Grid>
    );
  };

  const renderOrderInfo = () => {
    const orderInfo = [
      { label: 'Outlet', value: data?.outletName || '-' },
      { label: 'Brand', value: data?.brandName || '-' },
      { label: 'Order ID', value: data?.orderNumberExternal || '-' },
      { label: 'Customer Name', value: data?.customerName || '-' },
      { label: 'Driver Name', value: data?.driverName || '-' },
      { label: 'PIN', value: data?.pin || '-' },
      { label: 'Sales Mode', value: data?.orderChannel || '-' },
      { label: 'Gross Sales', value: helpers.formatCurrency(data?.totalGrossPrice || 0, 'Rp') },
      { label: 'Total Price (Net Sales)', value: helpers.formatCurrency(data?.totalPrice || 0, 'Rp') }
    ];

    return (
      <Box gap={3} display='flex' flexDirection='column' borderBottom={1} pb={6} borderColor='#4C4E641F'>
        {orderInfo.map(item => renderDetailOrderInfo(item.label, item.value))}
      </Box>
    );
  };

  const renderOrderItem = () => {
    return (
      <Box gap={4} display='flex' flexDirection='column'>
        {data?.listOrderItem?.map((orderItem, idx) => {
          const variants = orderItem.listOrderItemVariant.map(v => v.variantName);
          const orderItemInfo = [
            { label: 'Menu', value: `${orderItem.menuItemName} x ${orderItem.menuItemQuantity}` },
            { label: 'Price', value: helpers.formatCurrency(orderItem.menuItemPrice, 'Rp') },
            {
              label: 'Slashed Price',
              value: orderItem.menuItemPrice !== orderItem.slashedPrice
                ? helpers.formatCurrency(orderItem.slashedPrice, 'Rp')
                : '-'
            },
            { label: 'Notes', value: orderItem.menuItemNotes || '-' },
            { label: 'Variants', value: !isEmpty(variants) ? variants.join(', ') : '-' }
          ];
          const isStrikeThrough = orderItem.menuItemPrice !== orderItem.slashedPrice;

          return (
            <Box key={orderItem.orderItemId} gap={2} p={5} display='flex' flexDirection='column' border={1} borderRadius={2} borderColor='#4C4E641F'>
              {orderItemInfo.map(item => renderDetailOrderItem(item, idx, isStrikeThrough))}
            </Box>
          );
        })}
      </Box>
    );
  };

  const customStepIcon = (stepIconProps: StepIconProps) => {
    const { active, completed, error } = stepIconProps;

    if (error) {
      return <Cancel color='error' />;
    } else if (completed) {
      return <CheckCircle color='primary' />;
    } else if (active) {
      return <Adjust color='primary' />;
    }
    return <CircleOutlined sx={theme => ({ color: helpers.setColorOpacity(theme.palette.primary.main, 0.25) })} />;
  };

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
      borderColor: helpers.setColorOpacity(theme.palette.primary.main, 0.25),
      borderWidth: 3,
      borderRadius: 1
    }
  }));

  const renderStepper = () => {
    const latest = data?.statuses[data.statuses.length - 1];
    const findIndex = steps.findIndex(e => e.key === latest?.status);
    const isEarlyCancel = latest?.status === ORDER_STATUS.EARLY_CANCELLED;
    let activeStep = findIndex;

    if (latest?.status === ORDER_STATUS.COMPLETED) {
      activeStep = steps.length;
    } else if (latest?.status === ORDER_STATUS.CANCELLED || isEarlyCancel) {
      const indexSpliced = data ? data.statuses.length - 1 : 0;
      activeStep = isEarlyCancel ? 0 : indexSpliced;
      steps.splice(
        isEarlyCancel ? 0 : indexSpliced,
        0,
        {
          label: isEarlyCancel ? 'Dibatalkan lebih awal' : 'Pesanan Dibatalkan',
          key: isEarlyCancel ? ORDER_STATUS.EARLY_CANCELLED : ORDER_STATUS.CANCELLED
        });
    }

    return (
      <Stepper activeStep={activeStep} alternativeLabel connector={<CustomConnector />}>
        {steps.map((e) => {
          const isCancel = e.key === ORDER_STATUS.CANCELLED || e.key === ORDER_STATUS.EARLY_CANCELLED;
          const stepData = data?.statuses.find(item => e.key === item.status);
          let timestamp = stepData?.status ? dayjs(stepData?.timestamp).format('DD MMM YYYY - HH:mm') : '-';
          if (isEarlyCancel && stepData?.status !== ORDER_STATUS.EARLY_CANCELLED) {
            timestamp = '-';
          }
          return (
            <Step key={e.label}>
              <StepLabel error={isCancel} StepIconComponent={customStepIcon}>
                <Typography>{e.label}</Typography>
                <Typography variant="body2" sx={theme => ({ color: theme.palette.secondary.light })}>
                  {timestamp}
                </Typography>
              </StepLabel>
            </Step>
          );
        })}
      </Stepper>
    );
  };

  return (
    <Dialog open={isOpen && !isEmpty(data)} maxWidth='md' fullWidth onClose={onClose}>
      <Box sx={{ p: 5 }}>
        <DialogTitle variant="h5" display='flex' justifyContent='space-between' flexDirection='row'>
          Detail Order
          <IconButton onClick={onClose}><Close /></IconButton>
        </DialogTitle>
        <DialogContent>
          {renderOrderInfo()}
        </DialogContent>
        {isRenderProgress() &&
          <DialogContent sx={{ mt: 8 }}>
            {renderStepper()}
          </DialogContent>
        }
        <DialogTitle variant="h6">
          Order
        </DialogTitle>
        <DialogContent>
          {renderOrderItem()}
        </DialogContent>
      </Box>
    </Dialog>
  );
};

export default ModalDetailOrder;
