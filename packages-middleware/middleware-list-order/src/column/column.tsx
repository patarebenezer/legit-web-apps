import { CustomButton, CustomChip } from '@middleware/components';
import { OrdersType, ORDER_STATUS } from '@middleware/types';
import { helpers } from '@middleware/utils';
import { Box } from '@mui/material';
import dayjs from 'dayjs';
import { MRT_ColumnDef } from 'material-react-table';

const getColorStatus = (status: string) => {
  switch (status) {
    case ORDER_STATUS.CREATED:
      return 'secondary';
    case ORDER_STATUS.PROCESSED_BY_KITCHEN:
      return 'info';
    case ORDER_STATUS.FOOD_READY:
      return 'primary';
    case ORDER_STATUS.IN_DELIVERY:
      return 'warning';
    case ORDER_STATUS.COMPLETED:
    case ORDER_STATUS.FINISHED:
      return 'success';
    case ORDER_STATUS.FAILED:
    case ORDER_STATUS.CANCELLED:
    case ORDER_STATUS.EARLY_CANCELLED:
      return 'error';
    default:
      return;
  }
};

const getColorProcessingTime = (time: number) => {
  if (time > 10) {
    return 'warning';
  } else if (time > 15) {
    return 'error';
  }

  return 'success';
};

const column = (
  offset: number,
  canManage: boolean,
  onClickShowDetail: (orderId: string) => void,
  onClickPushOrder: (orderId: string) => void,
  selectedId: string
): MRT_ColumnDef<OrdersType.OrderData>[] => {
  return [
    {
      header: 'No',
      accessorKey: 'orderId',
      Cell: ({ row }) => row.index + 1 + offset,
      size: 10
    },
    {
      header: 'Action',
      Cell: ({ row }) => (
        <Box display="flex" gap={2}>
          <CustomButton
            variant="outlined"
            color="primary"
            onClick={() => onClickShowDetail(row.original.orderId)}>
            Show Detail
          </CustomButton>
          {!row.original.isalreadySyncWithBackend && canManage && (
            <CustomButton
              variant="outlined"
              color="error"
              disabled={selectedId === row.original.orderId}
              onClick={() => onClickPushOrder(row.original.orderId)}>
              Push Order
            </CustomButton>
          )}
        </Box>
      )
    },
    {
      header: 'Outlet Name',
      accessorKey: 'outletName',
      muiTableBodyCellProps: {
        sx: theme => ({
          [theme.breakpoints.up('sm')]: { whiteSpace: 'nowrap' }
        })
      }
    },
    {
      header: 'Brand',
      accessorKey: 'brandName'
    },
    {
      header: 'Order ID',
      accessorKey: 'orderNumberExternal'
    },
    {
      header: 'Customer Name',
      Cell: ({ row }) => row.original.customerName || '-'
    },
    {
      header: 'Time',
      Cell: ({ row }) =>
        dayjs(row.original.createdDatetime, 'YYYY-MM-DD HH:mm:ss').format(
          'DD/MM/YYYY HH:mm:ss'
        )
    },
    {
      header: 'Status',
      Cell: ({ row }) => (
        <CustomChip
          label={helpers.capitalizeLetter(
            row.original.status.replace(/_/g, ' ')
          )}
          customColor={getColorStatus(row.original.status)}
        />
      ),
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' }
    },
    {
      header: 'Total Processing Time',
      Cell: ({ row }) => (
        <CustomChip
          label={`${row.original.processTime} minutes`}
          customColor={getColorProcessingTime(
            Math.round(row.original.processTime)
          )}
        />
      ),
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      size: 200
    }
  ];
};

export default column;
