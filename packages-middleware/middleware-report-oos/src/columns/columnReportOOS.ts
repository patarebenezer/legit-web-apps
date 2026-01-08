import { ReportsType } from '@middleware/types';
import { MRT_ColumnDef } from 'material-react-table';

const columnReportOOS = (
  offset: number
): MRT_ColumnDef<ReportsType.ReportOOSData>[] =>
  [
    {
      header: 'No',
      Cell: ({ row }) => (row.index + 1 + offset),
      size: 10
    },
    {
      header: 'Date',
      accessorKey: 'date'
    },
    {
      header: 'Brand',
      accessorKey: 'brandName'
    },
    {
      header: 'Outlet Name',
      accessorKey: 'outletName',
      size: 400
    },
    {
      header: 'OOS Menu',
      accessorKey: 'oosMenu'
    },
    {
      header: 'OOS Variant',
      accessorKey: 'oosVariant'
    }
  ];

export default columnReportOOS;