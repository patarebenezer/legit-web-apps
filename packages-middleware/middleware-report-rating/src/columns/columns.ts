import { ReportsType } from '@middleware/types';
import { MRT_ColumnDef } from 'material-react-table';

const column = (
  offset: number
): MRT_ColumnDef<ReportsType.ReportRatingData>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + offset,
    size: 10
  },
  {
    header: 'Company',
    accessorKey: 'company_name'
  },
  {
    header: 'Brand',
    accessorKey: 'brand_name'
  },
  {
    header: 'Outlet',
    accessorKey: 'outlet_name',
    size: 300
  },
  {
    header: 'Outlet Code',
    accessorKey: 'outlet_code'
  },
  {
    header: 'Platform',
    accessorKey: 'platform_name'
  },
  {
    header: 'Rating Date',
    accessorKey: 'rating_date'
  },
  {
    header: 'Customer Name',
    accessorKey: 'customer_name',
    Cell: ({ row }) => row.original.customer_name || '-'
  },
  {
    header: 'Rating Score',
    accessorKey: 'rating_score'
  },
  {
    header: 'Intent',
    accessorKey: 'intent_label',
    Cell: ({ row }) => row.original.intent_label || '-'
  },
  {
    header: 'Sentiment',
    accessorKey: 'sentiment_label',
    Cell: ({ row }) => row.original.sentiment_label || '-'
  },
  {
    header: 'Language',
    accessorKey: 'language',
    Cell: ({ row }) => row.original.language || '-'
  },
  {
    header: 'Rating Description',
    accessorKey: 'rating_description',
    Cell: ({ row }) => row.original.rating_description || '-',
    size: 400
  },
  {
    header: 'Menu',
    accessorKey: 'menu',
    Cell: ({ row }) => row.original.menu || '-'
  }
];

export default column;
