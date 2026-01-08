import { helpers } from '@middleware/utils';
import { MRT_ColumnDef } from 'material-react-table';
import React from 'react';
import { ListMenuVariantProps } from 'src/pages/PricingMenuTemplatePage';

const ListVariantColumn = (
  offset: number,
  renderPrice: (name: string) => React.ReactNode
): MRT_ColumnDef<ListMenuVariantProps>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + offset,
    size: 10
  },
  {
    header: 'Variant Name',
    accessorKey: 'name',
    muiTableBodyCellProps: { sx: { whiteSpace: 'nowrap' } }
  },
  {
    header: 'Basic Variant Price',
    accessorKey: 'basePrice',
    Cell: ({ row }) => helpers.formatCurrency(row.original.basePrice, 'Rp')
  },
  {
    header: 'Template Variant Price',
    accessorKey: 'price',
    Cell: ({ row }) => renderPrice(row.original.name)
  }
];

export default ListVariantColumn;
