import { CustomChip } from '@middleware/components';
import { MRT_ColumnDef } from 'material-react-table';
import { MenuType } from 'src/pages/oos-setting/OOSSettingPage';
import React from 'react';

const renderStatus = (status: boolean) => {
  if (status) {
    return <CustomChip label="Aktif" customColor="success" />;
  }

  return <CustomChip label="Nonaktif" customColor="error" />;
};

const columnMenu = (
  offset: number,
  renderCheckbox: (data: MenuType, menuItemId: number) => React.ReactNode,
  renderHeader: React.ReactNode
): MRT_ColumnDef<MenuType>[] => {
  return [
    {
      header: 'Action',
      Header: renderHeader,
      Cell: ({ row }) => renderCheckbox(row.original, row.original.menuItemId),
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
      header: 'Menu Name',
      accessorKey: 'menuItemName',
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
      accessorKey: 'menuItemAvailability',
      Cell: ({ row }) => renderStatus(row.original.menuItemAvailability),
      muiTableHeadCellProps: { align: 'center', sx: { p: 0 } },
      muiTableBodyCellProps: { align: 'center', sx: { p: 0 } },
      size: 10
    }
  ];
};

export default columnMenu;
