import { MRT_ColumnDef } from 'material-react-table'
import { IListBankStatement } from '../types'
import { Button } from '@mui/material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (showDetail: (_row: IListBankStatement) => void): MRT_ColumnDef<IListBankStatement>[] => [
  // {
  //   accessorKey: 'id',
  //   header: 'No',
  //   Cell: ({ row }) => (
  //     <>{row.index + 1}</>
  //   ),
  //   enableColumnFilter: false,
  // },
  {
    accessorKey: 'filename',
    header: 'Filename',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'uploaded_by.userfullname',
    header: 'Uploaded By',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'upload_date',
    header: 'Upload Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <a className='text-primary'>{cell.getValue<string>()}</a> : <span>-</span>,
    enableColumnFilter: false
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Button
        color='primary'
        variant='contained'
        size='small'
        onClick={() => {
          showDetail(row.original)
        }}
      >
        <div style={{ color: 'white' }}>Details</div>
      </Button>
    ),
    enableColumnFilter: false
  }
]

export default columns
