import { CustomChip } from '@middleware/components';
import { MRT_ColumnDef } from 'material-react-table';
import { VariantType } from 'src/pages/oos-setting/OOSSettingPage';

const renderStatus = (status: boolean) => {
  if (status) {
    return <CustomChip label="Aktif" customColor="success" />;
  }

  return <CustomChip label="Nonaktif" customColor="error" />;
};

const columnVariant = (
  offset: number,
  renderCheckbox: (
    data: VariantType,
    variantGroupId: string
  ) => React.ReactNode,
  renderHeader: React.ReactNode
): MRT_ColumnDef<VariantType>[] => {
  return [
    {
      header: 'Action',
      Header: renderHeader,
      Cell: ({ row }) =>
        renderCheckbox(row.original, row.original.variantGroupId),
      muiTableHeadCellProps: { align: 'center', sx: { p: 0 } },
      muiTableBodyCellProps: { align: 'center', sx: { p: 0 } },
      size: 5
    },
    {
      header: 'No',
      Cell: ({ row }) => row.index + 1 + offset,
      size: 5
    },
    {
      header: 'Variant Name',
      accessorKey: 'variantName',
      size: 110,
      muiTableBodyCellProps: {
        sx: theme => ({
          [theme.breakpoints.down('sm')]: {
            maxWidth: 80,
            wordBreak: 'break-word'
          }
        })
      }
    },
    {
      header: 'Status',
      accessorKey: 'variantAvailability',
      Cell: ({ row }) => renderStatus(row.original.variantAvailability),
      muiTableHeadCellProps: { align: 'center', sx: { p: 0 } },
      muiTableBodyCellProps: { align: 'center', sx: { p: 0 } },
      size: 10
    }
  ];
};

export default columnVariant;
