import { MRT_ColumnDef } from 'material-react-table'
import { IListDisbursement } from 'src/types'
import { Button } from '@mui/material'
import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columnReceive = (
  showDetail: (_row: any) => void,
  generateTemplate: (_row: any) => void,
  flexTrue: (_row: any) => void,
  flexFalse: (_row: any) => void,
  isShow: boolean
): MRT_ColumnDef<IListDisbursement>[] => [
  {
    accessorKey: 'type_name',
    header: 'Type Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 75
  },
  {
    accessorKey: 'doc_date',
    header: 'Document Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        moment(cell.getValue<string>()).format('DD-MM-YYYY')
      ) : (
        // <a className="text-primary">{cell.getValue<string>()}</a>
        <span>-</span>
      ),
    enableColumnFilter: false
  },
  {
    accessorKey: 'additional_information',
    header: 'Additional Information',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 225,
    enableColumnFilter: false
  },
  {
    accessorKey: 'total_amount',
    header: 'Amount',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    size: 75,
    enableColumnFilter: false
  },
  {
    accessorKey: 'status_name',
    header: 'Status Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 75,
    enableColumnFilter: false
  },
  {
    accessorKey: 'created_by.userfullname',
    header: 'Created By',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 75,
    enableColumnFilter: false
  },
  {
    accessorKey: 'generate',
    header: 'Generate',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    size: 75,
    enableHiding: false
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <>
        <Button
          color='primary'
          variant='outlined'
          size='small'
          onClick={() => {
            showDetail(row.original)
          }}
          sx={{ marginRight: 2 }}
        >
          <div style={{ color: '#666CFF', fontWeight: 'bold' }}>Detail</div>
        </Button>
        <Button
          color='primary'
          variant='contained'
          size='small'
          sx={{ marginRight: 2 }}
          disabled={isShow ? row.original.generate === 2 : false}
          onClick={() => {
            generateTemplate(row.original)
          }}
        >
          <div style={{ color: 'white' }}>Generate</div>
        </Button>
        {isShow ? (
          <>
            {row.original.generate === 2 ? (
              <Button
                color='error'
                variant='contained'
                size='small'
                onClick={() => {
                  flexFalse(row.original)
                }}
              >
                <div style={{ color: 'white' }}>Revert</div>
              </Button>
            ) : (
              <Button
                color='success'
                variant='contained'
                size='small'
                disabled={row.original.generate === 0 || row.original.generate === 3}
                onClick={() => {
                  flexTrue(row.original)
                }}
              >
                <div style={{ color: 'white' }}>Done</div>
              </Button>
            )}
          </>
        ) : null}
      </>
    ),
    enableColumnFilter: false
  }
]

export default columnReceive
