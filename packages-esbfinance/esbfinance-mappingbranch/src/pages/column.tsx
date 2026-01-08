import { MRT_ColumnDef } from 'material-react-table';
import { IListMappingBranch } from '../types';
import { Button } from '@mui/material';

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (
  setOpenModalEditDetails: (_row: any) => void
): MRT_ColumnDef<IListMappingBranch>[] => [
    {
      header: 'No',
      Cell: ({ row }) => (
        <>{row.index + 1}</>
      ),
      enableColumnFilter: false,
      size: 50
    },
    {
      header: 'Action',
      Cell: ({ row }) => (
        <>
          <Button
            color="primary"
            variant="contained"
            size="small"
            sx={{ mr: 2 }}
            onClick={() => {
              setOpenModalEditDetails(row.original);
            }}
          >
            <div style={{ color: 'white' }}>Edit</div>
          </Button>
        </>
      ),
      enableColumnFilter: false,
      size: 120
    },
    {
      accessorKey: 'branch_from_esb',
      header: 'Branch ESB',
      Cell: ({ cell }) =>
        cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>,
      enableColumnFilter: false,
    },
    {
      accessorKey: 'grab_name',
      header: 'Grab Name',
      Cell: ({ cell }) =>
        cell.getValue<string>() ? (
          <a className="text-primary">{cell.getValue<string>()}</a>
        ) : (
          <span>-</span>
        ),
      enableColumnFilter: false,
    },
    {
      accessorKey: 'gobiz_name',
      header: 'Gobiz Name',
      Cell: ({ cell }) =>
        cell.getValue<string>() ? (
          <a className="text-primary">{cell.getValue<string>()}</a>
        ) : (
          <span>-</span>
        ),
      enableColumnFilter: false,
    },
    {
      accessorKey: 'shopee_name',
      header: 'Shopee Name',
      Cell: ({ cell }) =>
        cell.getValue<string>() ? (
          <a className="text-primary">{cell.getValue<string>()}</a>
        ) : (
          <span>-</span>
        ),
      enableColumnFilter: false,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      Cell: ({ cell }) =>
        cell.getValue<string>() ? (
          <div style={{ backgroundColor: 'rgb(114, 225, 40)', width: 'fit-content', padding: '1px 8px', borderRadius: '8px', color: 'white' }}>Active</div>
        ) : (
          <div style={{ backgroundColor: 'red', width: 'fit-content', padding: '1px 8px', borderRadius: '8px', color: 'white' }}>Inactive</div>
        ),
      enableColumnFilter: false,
    },
  ];

export default columns;
