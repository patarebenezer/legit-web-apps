import { CustomButton, CustomChip } from '@middleware/components';
import { ORDER_STATUS_TRANSACTION, ReportsType } from '@middleware/types';
import { helpers } from '@middleware/utils';
import dayjs from 'dayjs';
import { MRT_ColumnDef } from 'material-react-table';

const getColorStatus = (status: ORDER_STATUS_TRANSACTION) => {
  switch (status) {
  case ORDER_STATUS_TRANSACTION.CREATED:
    return 'secondary';
  case ORDER_STATUS_TRANSACTION.PROCESSED_BY_KITCHEN:
    return 'info';
  case ORDER_STATUS_TRANSACTION.FOOD_READY:
    return 'primary';
  case ORDER_STATUS_TRANSACTION.IN_DELIVERY:
    return 'warning';
  case ORDER_STATUS_TRANSACTION.COMPLETED:
  case ORDER_STATUS_TRANSACTION.FINISHED:
    return 'success';
  case ORDER_STATUS_TRANSACTION.FAILED:
  case ORDER_STATUS_TRANSACTION.CANCELLED:
  case ORDER_STATUS_TRANSACTION.EARLY_CANCELLED:
  case ORDER_STATUS_TRANSACTION.VOID:
    return 'error';
  default:
    return;
  }
};

const column = (
  offset: number,
  onClickView: (id: string) => void
): MRT_ColumnDef<ReportsType.ReportTransactionData>[] =>
  [
    {
      header: 'No',
      Cell: ({ row }) => (row.index + 1 + offset),
      size: 10
    },
    {
      header: 'Action',
      Cell: ({ row }) => (
        <CustomButton
          variant="outlined"
          color="primary"
          onClick={() => onClickView(row.original.orderId)}
        >
          View
        </CustomButton>
      ),
      size: 50,
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' }
    },
    {
      header: 'Date',
      Cell: ({ row }) => dayjs(row.original.timestamp).format('DD MMM YYYY [at] HH:mm')
    },
    {
      header: 'Status',
      Cell: ({ row }) => (
        <CustomChip
          label={helpers.capitalizeLetter(row.original.status.replace(/_/g, ' '))}
          customColor={getColorStatus(row.original.status)}
        />
      ),
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' }
    },
    {
      header: 'Order ID',
      accessorKey: 'orderId',
      size: 400
    },
    {
      header: 'External Order ID',
      accessorKey: 'orderIdExternal'
    },
    {
      header: 'Company',
      accessorKey: 'companyName',
      Cell: ({ row }) => helpers.capitalizeLetter(row.original.companyName)
    },
    {
      header: 'Brand',
      accessorKey: 'brand'
    },
    {
      header: 'Outlet',
      accessorKey: 'outletName',
      size: 300
    },
    {
      header: 'Gross Sales (Rp)',
      accessorKey: 'totalAmount',
      Cell: ({ row }) => helpers.formatCurrency(row.original.totalAmount, 'Rp')
    },
    {
      header: 'Discount Applied (Rp)',
      accessorKey: 'discount',
      Cell: ({ row }) => row.original.discount ? helpers.formatCurrency(row.original.discount, 'Rp') : '-'
    },
    {
      header: 'Net Amount (Rp)',
      accessorKey: 'netSales',
      Cell: ({ row }) => helpers.formatCurrency(row.original.netSales, 'Rp')
    },
    {
      header: 'Sales Mode',
      accessorKey: 'channel',
      Cell: ({ row }) => helpers.capitalizeLetter(row.original.channel)
    },
    {
      header: 'Payment Method',
      accessorKey: 'paymentMethod',
      Cell: ({ row }) => row.original.paymentMethod || '-'
    },
    {
      header: 'Cashier Name',
      accessorKey: 'cashier',
      Cell: ({ row }) => row.original.cashier || '-'
    },
    {
      header: 'Customer Name',
      accessorKey: 'customerName',
      Cell: ({ row }) => row.original.customerName || '-'
    },
    {
      header: 'Customer Phone Number',
      accessorKey: 'mobileNumber',
      Cell: ({ row }) => row.original.mobileNumber || '-',
      size: 240
    }
  ];

export default column;