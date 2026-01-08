import { DeleteOutline } from '@mui/icons-material';
import { IconButton } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';
import React from 'react';
import { VariantItemForm } from 'src/pages/AddMenuItemPage';

const VariantItemColumn = (
  inputVariantName: (idx: number) => React.ReactNode,
  inputVariantCode: (idx: number) => React.ReactNode,
  inputVariantPrice: (idx: number) => React.ReactNode,
  onRemoveVariant: (idx: number) => void,
  disabled?: boolean
): MRT_ColumnDef<VariantItemForm>[] => [
  {
    header: 'Variant Name',
    Cell: ({ row }) => inputVariantName(row.index),
    muiTableBodyCellProps: { sx: { verticalAlign: 'top' } }
  },
  {
    header: 'Variant Code',
    Cell: ({ row }) => inputVariantCode(row.index),
    muiTableBodyCellProps: { sx: { verticalAlign: 'top' } }
  },
  {
    header: 'Price',
    Cell: ({ row }) => inputVariantPrice(row.index),
    muiTableBodyCellProps: { sx: { verticalAlign: 'top' } }
  },
  {
    header: '-',
    Cell: ({ row }) => (
      <IconButton
        onClick={() => onRemoveVariant(row.index)}
        disabled={disabled}>
        <DeleteOutline />
      </IconButton>
    ),
    size: 10,
    muiTableBodyCellProps: {
      align: 'center',
      sx: { verticalAlign: 'top', p: 0 }
    },
    muiTableHeadCellProps: { align: 'center' }
  }
];

export default VariantItemColumn;
