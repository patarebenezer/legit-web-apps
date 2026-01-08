import { ReportsType } from '@middleware/types';
import { MRT_ColumnDef } from 'material-react-table';

const columnReportOOSDetail = (
  offset: number
): MRT_ColumnDef<ReportsType.ReportOOSDetailData>[] =>
  [
    {
      header: 'No',
      Cell: ({ row }) => (row.index + 1 + offset),
      size: 10
    },
    {
      header: 'Date',
      accessorKey: 'oosDate',
      Cell: ({ row }) => row.original.oosDate || '-'
    },
    {
      header: 'Time',
      accessorKey: 'oosTime',
      Cell: ({ row }) => row.original.oosTime || '-'
    },
    {
      header: 'Brand',
      accessorKey: 'brand',
      Cell: ({ row }) => row.original.brand || '-'
    },
    {
      header: 'Outlet Name',
      accessorKey: 'outlet',
      Cell: ({ row }) => row.original.outlet || '-',
      size: 400
    },
    {
      header: 'Type',
      accessorKey: 'type',
      Cell: ({ row }) => row.original.type || '-'
    },
    {
      header: 'Name',
      accessorKey: 'name',
      Cell: ({ row }) => row.original.name || '-',
      size: 300
    },
    {
      header: 'OOS By',
      accessorKey: 'oosBy',
      Cell: ({ row }) => row.original.oosBy || '-'
    },
    {
      header: 'OOS Category',
      accessorKey: 'category',
      Cell: ({ row }) => row.original.category || '-'
    },
    {
      header: 'OOS Reason',
      accessorKey: 'remark',
      Cell: ({ row }) => row.original.remark || '-',
      size: 400
    },
    {
      header: 'Active Date',
      accessorKey: 'activeDate',
      Cell: ({ row }) => row.original.activeDate || '-'
    },
    {
      header: 'Active Time',
      accessorKey: 'activeTime',
      Cell: ({ row }) => row.original.activeTime || '-'
    },
    {
      header: 'Active By',
      accessorKey: 'activeBy',
      Cell: ({ row }) => row.original.activeBy || '-'
    }
  ];

export default columnReportOOSDetail;