import { CustomChip } from '@middleware/components';
import { ReportsType } from '@middleware/types';
import { helpers } from '@middleware/utils';
import { FiberManualRecord } from '@mui/icons-material';
import { Box, Link, Typography } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';

const getColorProcessingTime = (time: number) => {
  if (time > 10) {
    return 'warning';
  } else if (time > 15) {
    return 'error';
  }

  return 'success';
};

type colorUnion = 'success' | 'warning' | 'error';

const avgTimeInfo = [
  {
    label: '0-10 minutes',
    color: 'success' as colorUnion
  },
  {
    label: '10-15 minutes',
    color: 'warning' as colorUnion
  },
  {
    label: 'more than 15 minutes',
    color: 'error' as colorUnion
  }
];

const column = (
  offset: number,
  handleTooltip: (
    label: React.ReactNode,
    title: React.ReactNode
  ) => React.ReactNode
): MRT_ColumnDef<ReportsType.ReportOutletActivityData>[] => {
  return [
    {
      header: 'No',
      accessorKey: 'outletId',
      Cell: ({ row }) => row.index + 1 + offset,
      size: 10
    },
    {
      header: 'Outlet Name',
      accessorKey: 'outletName',
      Cell: ({ row }) =>
        `${row.original.outletName} (${row.original.brandName})`,
      enableSorting: false,
      muiTableBodyCellProps: {
        sx: theme => ({
          [theme.breakpoints.up('sm')]: { whiteSpace: 'nowrap' }
        })
      }
    },
    {
      header: 'OOS Menu',
      accessorKey: 'menuOos',
      Cell: ({ row }) => (
        <Link
          href={`/home/oos-management/${row.original.outletId}?brandName=${row.original.brandName}`}
          underline="always">
          {row.original.menuOos}
        </Link>
      ),
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' }
    },
    {
      header: 'OOS Variant',
      accessorKey: 'variantOos',
      Cell: ({ row }) => (
        <Link
          href={`/home/oos-management/${row.original.outletId}?brandName=${row.original.brandName}`}
          underline="always">
          {row.original.variantOos}
        </Link>
      ),
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' }
    },
    {
      header: 'Received GoFood',
      accessorKey: 'gojekReceivedOrder',
      Header: () =>
        handleTooltip(
          'Received GoFood',
          'Total received order exclude cancelled / early cancelled'
        ),
      Cell: ({ row }) => (
        <Link
          href={`/home/list-order?outletId=${row.original.outletId}&channel=GJK&status=COMPLETED`}
          underline="always">
          {row.original.gojekReceivedOrder}
        </Link>
      ),
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' }
    },
    {
      header: 'Received GrabFood',
      accessorKey: 'grabReceivedOrder',
      Header: () =>
        handleTooltip(
          'Received GrabFood',
          'Total received order exclude cancelled / early cancelled'
        ),
      Cell: ({ row }) => (
        <Link
          href={`/home/list-order?outletId=${row.original.outletId}&channel=GRB&status=COMPLETED`}
          underline="always">
          {row.original.grabReceivedOrder}
        </Link>
      ),
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' }
    },
    {
      header: 'Net Sales GoFood',
      accessorKey: 'gojekTotalOrder',
      Header: () =>
        handleTooltip(
          'Net Sales GoFood',
          'Total Sales after discount, exclude cancelled & early cancelled'
        ),
      Cell: ({ row }) => (
        <Box>{helpers.formatCurrency(row.original.gojekTotalOrder, 'Rp')}</Box>
      ),
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      enableSorting: false
    },
    {
      header: 'Net Sales GrabFood',
      accessorKey: 'grabTotalOrder',
      Header: () =>
        handleTooltip(
          'Net Sales GrabFood',
          'Total Sales after discount, exclude cancelled & early cancelled'
        ),
      Cell: ({ row }) => (
        <Box>{helpers.formatCurrency(row.original.grabTotalOrder, 'Rp')}</Box>
      ),
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' },
      enableSorting: false
    },
    {
      header: 'Cancelled GoFood',
      accessorKey: 'gojekCancelledOrder',
      Header: () =>
        handleTooltip(
          'Cancelled GoFood',
          'Total cancelled & early cancelled order on outlet'
        ),
      Cell: ({ row }) => (
        <Link
          href={`/home/list-order?outletId=${row.original.outletId}&channel=GJK&status=CANCELLED`}
          underline="always">
          {row.original.gojekCancelledOrder}
        </Link>
      ),
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' }
    },
    {
      header: 'Cancelled GrabFood',
      accessorKey: 'grabCancelledOrder',
      Header: () =>
        handleTooltip(
          'Cancelled GrabFood',
          'Total cancelled & early cancelled order on outlet'
        ),
      Cell: ({ row }) => (
        <Link
          href={`/home/list-order?outletId=${row.original.outletId}&channel=GRB&status=CANCELLED`}
          underline="always">
          {row.original.grabCancelledOrder}
        </Link>
      ),
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' }
    },
    {
      header: 'Failed GoFood',
      accessorKey: 'gojekFailedOrder',
      Header: () =>
        handleTooltip('Failed GoFood', 'Total ‘failed push to POS’ order'),
      Cell: ({ row }) => (
        <Link
          href={`/home/list-order?outletId=${row.original.outletId}&channel=GJK&status=FAILED`}
          underline="always">
          {row.original.gojekFailedOrder}
        </Link>
      ),
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' }
    },
    {
      header: 'Failed GrabFood',
      accessorKey: 'grabFailedOrder',
      Header: () =>
        handleTooltip('Failed GrabFood', 'Total ‘failed push to POS’ order'),
      Cell: ({ row }) => (
        <Link
          href={`/home/list-order?outletId=${row.original.outletId}&channel=GRB&status=FAILED`}
          underline="always">
          {row.original.grabFailedOrder}
        </Link>
      ),
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' }
    },
    {
      header: 'Avg Processing Time',
      Header: () =>
        handleTooltip(
          'Avg Processing Time',
          <Box>
            {avgTimeInfo.map(e => (
              <Box key={e.label} display="flex" gap={1} alignItems="center">
                <FiberManualRecord
                  sx={{ height: 12, width: 12 }}
                  color={e.color}
                />
                <Typography fontSize={12} color="#FFF">
                  {e.label}
                </Typography>
              </Box>
            ))}
          </Box>
        ),
      accessorKey: 'avgProcessing',
      Cell: ({ row }) => (
        <CustomChip
          label={`${row.original.avgProcessing} minutes`}
          customColor={getColorProcessingTime(
            Math.round(row.original.avgProcessing)
          )}
        />
      ),
      muiTableHeadCellProps: { align: 'center' },
      muiTableBodyCellProps: { align: 'center' }
    }
  ];
};

export default column;
