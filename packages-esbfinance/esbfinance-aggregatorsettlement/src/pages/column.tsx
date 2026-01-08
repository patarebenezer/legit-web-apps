import { MRT_ColumnDef } from 'material-react-table';
import { IListAggregatorSattlement } from '../types';
import { Button } from '@mui/material';
import moment from 'moment';

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (
  showDetail: (_row: IListAggregatorSattlement) => void, params: any
): MRT_ColumnDef<IListAggregatorSattlement>[] => [
    {
      header: 'No',
      Cell: ({ row }) => (
        <>{row.index + 1 + (params?.data?.length * (params?.currentPage - 1))}</>
      ),
      enableColumnFilter: false,
      size: 50,
    },
    {
      accessorKey: 'filename',
      header: 'Filename',
      Cell: ({ cell }) =>
        cell.getValue<string>() ? (
          <a className="text-primary">{cell.getValue<string>()}</a>
        ) : (
          <span>-</span>
        ),
      enableColumnFilter: false,
    },
    {
      accessorKey: 'uploaded_by.userfullname',
      header: 'Uploaded By',
      Cell: ({ cell }) =>
        cell.getValue<string>() ? (
          <a className="text-primary">{cell.getValue<string>()}</a>
        ) : (
          <span>-</span>
        ),
      enableColumnFilter: false,
    },
    {
      accessorKey: 'upload_date',
      header: 'Upload Date',
      Cell: ({ cell }) =>
        cell.getValue<string>() ? (
          // <a className="text-primary">{cell.getValue<string>()}</a>
          moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm:ss')
        ) : (
          <span>-</span>
        ),
      enableColumnFilter: false,
    },
    {
      header: 'Action',
      Cell: ({ row }) => (
        <Button
          color="primary"
          variant="contained"
          size="small"
          onClick={() => {
            showDetail(row.original);
          }}
        >
          <div style={{ color: 'white' }}>Details</div>
        </Button>
      ),
      enableColumnFilter: false,
    },
  ];

export default columns;
